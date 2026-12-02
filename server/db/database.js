import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { DEFAULT_RAFAEL_SIGNATURE } from '../config.js';
import { OFFICIAL_DEFECT_CODES } from './defectCatalog.js';

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUNDLED_DB_FILE = path.join(__dirname, 'borgwarner_garantias.json');
const DB_FILE = process.env.DB_FILE
  ? path.resolve(__dirname, '..', process.env.DB_FILE)
  : (process.env.VERCEL ? '/tmp/borgwarner_garantias.json' : (process.env.NODE_ENV === 'test' ? path.join(__dirname, 'test_db.json') : BUNDLED_DB_FILE));
const SCHEMA_FILE = path.join(__dirname, 'schema.sql');
const TABLE_NAMES = ['suppliers', 'carriers', 'users', 'defect_codes', 'warranties', 'file_records', 'audit_logs'];
const PRIMARY_KEYS = {
  suppliers: ['id'],
  carriers: ['id'],
  users: ['id'],
  defect_codes: ['code', 'category', 'product_line'],
  warranties: ['id'],
  file_records: ['id'],
  audit_logs: ['id']
};
const COLUMN_ALIASES = {
  defect_codes: { items: 'items_json' },
  warranties: {
    photos: 'photos_json',
    internal_notes: 'internal_notes_json',
    delivery_history: 'delivery_history_json'
  }
};
const JSON_TEXT_COLUMNS = new Set(['items_json', 'photos_json', 'internal_notes_json', 'delivery_history_json']);
const BOOLEAN_COLUMNS = new Set(['active', 'disassembly_acknowledged', 'is_laudo_restricted']);

class RelationalDatabase {
  constructor() {
    this.usePostgres = process.env.NODE_ENV === 'production' && process.env.PERSISTENCE_DRIVER === 'postgres';
    this.pgPool = null;
    this.pgLockClient = null;
    this.pgColumns = new Map();
    this.pendingPgOps = [];
    this.pgFlushQueue = Promise.resolve();
    this.tables = {
      users: [],
      suppliers: [],
      carriers: [],
      defect_codes: [],
      warranties: [],
      file_records: [],
      audit_logs: []
    };
    this.indices = {
      users_email: new Map(),
      users_id: new Map(),
      suppliers_id: new Map(),
      suppliers_cnpj: new Map(),
      carriers_id: new Map(),
      carriers_cnpj: new Map(),
      defect_codes_code: new Map(),
      warranties_id: new Map(),
      warranties_protocol: new Map(),
      warranties_supplier_id: new Map(),
      warranties_carrier_id: new Map(),
      warranties_status: new Map()
    };
    this.isDirty = false;
    this._saveTimer = null;
    this._remoteSyncTimer = null;
    this._sequenceCounter = 0;
    if (!this.usePostgres) this.init();

    process.on('beforeExit', () => {
      if (this.usePostgres) this.flushAndSync().catch(err => console.error('[DB] PostgreSQL flush falhou no encerramento.'));
      else this.flushSync();
    });
    process.on('exit', () => { if (!this.usePostgres) this.flushSync(); });
  }

  async initPostgres() {
    if (!this.usePostgres) return;
    this.pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.PGSSL === 'true'
        ? { rejectUnauthorized: true }
        : undefined,
      max: Math.max(2, Math.min(Number(process.env.PG_POOL_MAX) || 10, 30)),
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
      application_name: 'borgwarner-garantia'
    });
    try {
      this.pgLockClient = await this.pgPool.connect();
      await this.pgLockClient.query('SELECT 1');
      const lock = await this.pgLockClient.query(
        'SELECT pg_try_advisory_lock(hashtext($1)::bigint) AS locked',
        ['borgwarner-garantia-single-runtime']
      );
      if (!lock.rows[0]?.locked) {
        throw new Error('Outra instância do Portal já mantém o bloqueio do runtime. Este adaptador exige uma única instância.');
      }

      const columns = await this.pgLockClient.query(
        `SELECT table_name, column_name, data_type, is_nullable, column_default
         FROM information_schema.columns
         WHERE table_schema = current_schema() AND table_name = ANY($1::text[])
         ORDER BY table_name, ordinal_position`,
        [TABLE_NAMES]
      );
      for (const row of columns.rows) {
        if (!this.pgColumns.has(row.table_name)) this.pgColumns.set(row.table_name, []);
        this.pgColumns.get(row.table_name).push(row);
      }
      const missingTables = TABLE_NAMES.filter(name => !this.pgColumns.has(name));
      if (missingTables.length) {
        throw new Error(`Schema PostgreSQL ausente/incompleto (${missingTables.join(', ')}). Aplique server/db/schema.sql antes de iniciar.`);
      }

      for (const tableName of TABLE_NAMES) {
        const { rows } = await this.pgPool.query(`SELECT * FROM "${tableName}"`);
        this.tables[tableName] = rows.map(row => this._recordFromPostgresRow(row));
      }
      this.rebuildIndices();
      const previousCodes = new Map(this.tables.defect_codes.map(row => [this._postgresKey('defect_codes', row), JSON.stringify(row)]));
      this._ensureDefaultSignatures();
      this._ensureOfficialDefectCodes();
      for (const record of this.tables.defect_codes) {
        const key = this._postgresKey('defect_codes', record);
        if (previousCodes.get(key) !== JSON.stringify(record)) this._queuePostgresOp('upsert', 'defect_codes', record);
      }
      for (const record of this.tables.users) {
        const previous = record.auth_version;
        record.auth_version = Number(record.auth_version || 0);
        if (record.auth_version !== previous) this._queuePostgresOp('upsert', 'users', record);
      }
      this._sequenceCounter = Math.max(this._sequenceCounter, this._computeMaxProtocolSequence());
      if (this.pendingPgOps.length) await this.flushAndSync();
      console.log('[DB] PostgreSQL conectado; schema carregado e bloqueio de instância única adquirido.');
    } catch (err) {
      await this.closePostgres().catch(() => {});
      throw new Error(`Falha ao inicializar PostgreSQL: ${err.message}`);
    }
  }

  _recordFromPostgresRow(row) {
    let extras = row.extra_json;
    if (typeof extras === 'string') {
      try { extras = JSON.parse(extras); } catch (_err) { extras = {}; }
    }
    const record = {};
    for (const [key, value] of Object.entries(row)) {
      if (key === 'extra_json') continue;
      record[key] = value;
    }
    const aliases = { items_json: 'items', photos_json: 'photos', internal_notes_json: 'internal_notes', delivery_history_json: 'delivery_history' };
    for (const [column, property] of Object.entries(aliases)) {
      if (typeof record[column] === 'string') {
        try { record[property] = JSON.parse(record[column]); } catch (_err) { record[property] = record[column]; }
      }
      delete record[column];
    }
    const extraValues = extras && typeof extras === 'object' ? extras : {};
    const resolved = { ...extraValues, ...record };
    if (resolved.auth_version === undefined) resolved.auth_version = 0;
    if (resolved.created_at instanceof Date) resolved.created_at = resolved.created_at.toISOString();
    return resolved;
  }

  _postgresKey(tableName, record) {
    return PRIMARY_KEYS[tableName].map(key => String(record[key] ?? '')).join('\u0000');
  }

  _queuePostgresOp(type, tableName, record) {
    const snapshot = record ? JSON.parse(JSON.stringify(record)) : null;
    this.pendingPgOps.push({ type, tableName, record: snapshot });
    this.isDirty = true;
  }

  async _persistPostgresOp(client, operation) {
    const { type, tableName, record } = operation;
    const keyColumns = PRIMARY_KEYS[tableName];
    const columns = this.pgColumns.get(tableName);
    if (type === 'delete') {
      const values = keyColumns.map(key => record[key]);
      const where = keyColumns.map((key, index) => `"${key}" = $${index + 1}`).join(' AND ');
      await client.query(`DELETE FROM "${tableName}" WHERE ${where}`, values);
      return;
    }

    const valuesByColumn = new Map();
    for (const metadata of columns) {
      const column = metadata.column_name;
      if (column === 'extra_json') {
        valuesByColumn.set(column, record);
        continue;
      }
      const property = Object.entries(COLUMN_ALIASES[tableName] || {}).find(([, alias]) => alias === column)?.[0] || column;
      if (record[property] !== undefined) {
        let value = record[property];
        if (BOOLEAN_COLUMNS.has(column) && value !== null) value = typeof value === 'string' ? ['true', '1', 't', 'yes'].includes(value.trim().toLowerCase()) : Boolean(value);
        if (JSON_TEXT_COLUMNS.has(column) && value !== null && typeof value !== 'string') value = JSON.stringify(value);
        valuesByColumn.set(column, value);
      } else if (metadata.is_nullable === 'YES' && !metadata.column_default) {
        valuesByColumn.set(column, null);
      } else if (!metadata.column_default && keyColumns.includes(column)) {
        throw new Error(`Registro ${tableName} sem chave obrigatória ${column}.`);
      } else if (!metadata.column_default && metadata.is_nullable === 'NO') {
        throw new Error(`Registro ${tableName} sem campo obrigatório ${column}.`);
      }
    }
    const insertColumns = [...valuesByColumn.keys()];
    const placeholders = insertColumns.map((_, index) => `$${index + 1}`);
    const keySet = new Set(keyColumns);
    const updates = insertColumns.filter(column => !keySet.has(column)).map(column => `"${column}" = EXCLUDED."${column}"`);
    const conflict = keyColumns.map(key => `"${key}"`).join(', ');
    const sql = `INSERT INTO "${tableName}" (${insertColumns.map(column => `"${column}"`).join(', ')}) VALUES (${placeholders.join(', ')}) ON CONFLICT (${conflict}) DO UPDATE SET ${updates.join(', ')}`;
    await client.query(sql, insertColumns.map(column => valuesByColumn.get(column)));
  }

  async _flushPostgres() {
    if (!this.pendingPgOps.length) return;
    const operations = this.pendingPgOps.splice(0);
    const execute = async () => {
      const client = await this.pgPool.connect();
      try {
        await client.query('BEGIN');
        for (const operation of operations) await this._persistPostgresOp(client, operation);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK').catch(() => {});
        throw err;
      } finally {
        client.release();
      }
    };
    const task = this.pgFlushQueue.then(execute);
    this.pgFlushQueue = task.catch(() => {});
    try {
      await task;
      this.isDirty = this.pendingPgOps.length > 0;
    } catch (err) {
      this.pendingPgOps.unshift(...operations);
      this.isDirty = true;
      throw err;
    }
  }

  async closePostgres() {
    if (this.pgLockClient) {
      await this.pgLockClient.query('SELECT pg_advisory_unlock(hashtext($1)::bigint)', ['borgwarner-garantia-single-runtime']).catch(() => {});
      this.pgLockClient.release();
      this.pgLockClient = null;
    }
    if (this.pgPool) {
      await this.pgPool.end();
      this.pgPool = null;
    }
  }

  init() {
    const sourceFile = fs.existsSync(DB_FILE)
      ? DB_FILE
      : (!process.env.DB_FILE && process.env.NODE_ENV !== 'production' && fs.existsSync(BUNDLED_DB_FILE)
        ? BUNDLED_DB_FILE
        : null);
    if (sourceFile) {
      try {
        const raw = fs.readFileSync(sourceFile, 'utf8');
        const data = JSON.parse(raw);
        for (const tbl of Object.keys(this.tables)) {
          if (Array.isArray(data[tbl])) {
            this.tables[tbl] = data[tbl];
          }
        }
        this._sequenceCounter = this.tables.warranties.length;
        this.rebuildIndices();
        this._ensureDefaultSignatures();
        this._ensureOfficialDefectCodes();
        return;
      } catch (err) {
        console.warn('Erro ao carregar banco existente. Recriando estrutura...');
      }
    }
    this._ensureOfficialDefectCodes();
    this.flushSync();
  }

  async loadRemoteSnapshot() {
    // Legacy public-bucket snapshots are disabled; they exposed all account and warranty data.
    return false;
  }

  _ensureDefaultSignatures() {
    if (process.env.NODE_ENV === 'production') return;
    const rafael = (this.tables.users || []).find(u => u.id === 'usr_analista_rafael');
    if (rafael && (!rafael.signature || !rafael.signature.startsWith('data:image/'))) {
      rafael.signature = DEFAULT_RAFAEL_SIGNATURE;
      this.isDirty = true;
    }
  }

  _ensureOfficialDefectCodes() {
    if (!Array.isArray(this.tables.defect_codes) || this.tables.defect_codes.length === 0) {
      this.tables.defect_codes = JSON.parse(JSON.stringify(OFFICIAL_DEFECT_CODES));
      this.isDirty = true;
      return;
    }

    const existingMap = new Map();
    this.tables.defect_codes.forEach((c, idx) => {
      const key = `${c.category || ''}_${c.code || ''}_${c.product_line || ''}`;
      existingMap.set(key, idx);
    });

    let updatedAny = false;
    for (const official of OFFICIAL_DEFECT_CODES) {
      const key = `${official.category || ''}_${official.code || ''}_${official.product_line || ''}`;
      if (existingMap.has(key)) {
        const idx = existingMap.get(key);
        const current = this.tables.defect_codes[idx];
        const hasItems = Array.isArray(official.items) && official.items.length > 0;
        if (!current.items || current.items.length === 0 || current.description !== official.description) {
          this.tables.defect_codes[idx] = {
            ...current,
            description: official.description || current.description,
            result_suggestion: official.result_suggestion || current.result_suggestion,
            technical_opinion: official.technical_opinion || current.technical_opinion,
            items: hasItems ? official.items : current.items
          };
          updatedAny = true;
        }
      } else {
        this.tables.defect_codes.push(JSON.parse(JSON.stringify(official)));
        updatedAny = true;
      }
    }
    if (updatedAny) {
      this.isDirty = true;
    }
  }

  triggerRemoteSync() {
    // Remote JSON snapshots in Supabase public storage are intentionally disabled.
  }

  save(immediate = false) {
    this.isDirty = true;
    if (this.usePostgres) return;
    if (immediate) {
      this.flushSync();
      return;
    }
    if (this._saveTimer) return;
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      this.flushSync();
    }, 50);
  }

  clearWarranties() {
    if (this.usePostgres) {
      for (const record of this.tables.audit_logs) this._queuePostgresOp('delete', 'audit_logs', record);
      for (const record of this.tables.warranties) this._queuePostgresOp('delete', 'warranties', record);
    }
    this.tables.warranties = [];
    this.tables.audit_logs = [];
    this._sequenceCounter = 0;
    this.indices.warranties_id.clear();
    this.indices.warranties_protocol.clear();
    this.indices.warranties_supplier_id.clear();
    this.indices.warranties_carrier_id.clear();
    this.indices.warranties_status.clear();
    this.isDirty = true;
    this.flushSync();
  }

  async flushAndSync() {
    if (this._saveTimer) {
      clearTimeout(this._saveTimer);
      this._saveTimer = null;
    }
    if (this._remoteSyncTimer) {
      clearTimeout(this._remoteSyncTimer);
      this._remoteSyncTimer = null;
    }
    if (this.usePostgres) {
      await this._flushPostgres();
      return;
    }
    try {
      if (process.env.NODE_ENV !== 'test') {
        fs.writeFileSync(DB_FILE, JSON.stringify(this.tables, null, 2), 'utf8');
      }
    } catch (err) {
      console.error('Erro ao persistir banco em disco:', err);
    }
    this.isDirty = false;
  }

  flushSync() {
    if (this._saveTimer) {
      clearTimeout(this._saveTimer);
      this._saveTimer = null;
    }
    if (this.usePostgres) {
      if (this.isDirty) console.error('[DB] Alterações PostgreSQL pendentes; flush síncrono não é suportado.');
      return;
    }
    if (!this.isDirty && fs.existsSync(DB_FILE)) return;
    try {
      if (process.env.NODE_ENV !== 'test') {
        fs.writeFileSync(DB_FILE, JSON.stringify(this.tables, null, 2), 'utf8');
      }
      this.isDirty = false;
      this.triggerRemoteSync();
    } catch (err) {
      console.error('Erro ao persistir banco em disco:', err);
    }
  }

  indexRecord(tableName, record) {
    if (tableName === 'users') {
      if (record.email) this.indices.users_email.set(record.email.toLowerCase(), record);
      if (record.id) this.indices.users_id.set(record.id, record);
    } else if (tableName === 'suppliers') {
      if (record.id) this.indices.suppliers_id.set(record.id, record);
      if (record.cnpj) this.indices.suppliers_cnpj.set(record.cnpj.replace(/\D/g, ''), record);
    } else if (tableName === 'carriers') {
      if (record.id) this.indices.carriers_id.set(record.id, record);
      if (record.cnpj) this.indices.carriers_cnpj.set(record.cnpj.replace(/\D/g, ''), record);
    } else if (tableName === 'defect_codes') {
      if (record.code) this.indices.defect_codes_code.set(record.code, record);
    } else if (tableName === 'warranties') {
      if (record.id) this.indices.warranties_id.set(record.id, record);
      if (record.protocol) this.indices.warranties_protocol.set(record.protocol, record);
      if (record.supplier_id) {
        if (!this.indices.warranties_supplier_id.has(record.supplier_id)) {
          this.indices.warranties_supplier_id.set(record.supplier_id, []);
        }
        this.indices.warranties_supplier_id.get(record.supplier_id).push(record);
      }
      if (record.carrier_id) {
        if (!this.indices.warranties_carrier_id.has(record.carrier_id)) {
          this.indices.warranties_carrier_id.set(record.carrier_id, []);
        }
        this.indices.warranties_carrier_id.get(record.carrier_id).push(record);
      }
      if (record.status) {
        if (!this.indices.warranties_status.has(record.status)) {
          this.indices.warranties_status.set(record.status, []);
        }
        this.indices.warranties_status.get(record.status).push(record);
      }
    }
  }

  rebuildIndices() {
    for (const key of Object.keys(this.indices)) {
      this.indices[key].clear();
    }
    for (const u of this.tables.users) {
      this.indices.users_email.set(u.email.toLowerCase(), u);
      this.indices.users_id.set(u.id, u);
    }
    for (const s of this.tables.suppliers) {
      this.indices.suppliers_id.set(s.id, s);
      this.indices.suppliers_cnpj.set(s.cnpj.replace(/\D/g, ''), s);
    }
    for (const c of this.tables.carriers) {
      this.indices.carriers_id.set(c.id, c);
      this.indices.carriers_cnpj.set(c.cnpj.replace(/\D/g, ''), c);
    }
    for (const d of this.tables.defect_codes) {
      this.indices.defect_codes_code.set(d.code, d);
    }
    for (const w of this.tables.warranties) {
      this.indices.warranties_id.set(w.id, w);
      this.indices.warranties_protocol.set(w.protocol, w);
      
      if (!this.indices.warranties_supplier_id.has(w.supplier_id)) {
        this.indices.warranties_supplier_id.set(w.supplier_id, []);
      }
      this.indices.warranties_supplier_id.get(w.supplier_id).push(w);

      if (w.carrier_id) {
        if (!this.indices.warranties_carrier_id.has(w.carrier_id)) {
          this.indices.warranties_carrier_id.set(w.carrier_id, []);
        }
        this.indices.warranties_carrier_id.get(w.carrier_id).push(w);
      }

      if (!this.indices.warranties_status.has(w.status)) {
        this.indices.warranties_status.set(w.status, []);
      }
      this.indices.warranties_status.get(w.status).push(w);
    }
    this._sequenceCounter = Math.max(this._sequenceCounter, this.tables.warranties.length, this._computeMaxProtocolSequence());
  }

  _computeMaxProtocolSequence() {
    let maxSeq = 0;
    for (const w of (this.tables.warranties || [])) {
      if (w && w.protocol) {
        const m = String(w.protocol).match(/BW-\d{4}-(\d+)/);
        if (m) {
          const n = parseInt(m[1], 10);
          if (!isNaN(n) && n > maxSeq) maxSeq = n;
        }
      }
    }
    return maxSeq;
  }

  getNextWarrantySequence() {
    this._sequenceCounter = Math.max(this._sequenceCounter, this.tables.warranties.length, this._computeMaxProtocolSequence()) + 1;
    return this._sequenceCounter;
  }

  insert(tableName, record) {
    if (!this.tables[tableName]) throw new Error(`Tabela inexistente: ${tableName}`);
    this.tables[tableName].push(record);
    this.indexRecord(tableName, record);
    if (this.usePostgres) this._queuePostgresOp('upsert', tableName, record);
    this.save();
    return record;
  }

  insertMany(tableName, records) {
    if (!this.tables[tableName]) throw new Error(`Tabela inexistente: ${tableName}`);
    this.tables[tableName].push(...records);
    this.rebuildIndices();
    if (this.usePostgres) for (const record of records) this._queuePostgresOp('upsert', tableName, record);
    this.save(true);
  }

  update(tableName, id, updates) {
    const table = this.tables[tableName];
    if (!table) return null;
    let index = -1;
    if (typeof id === 'function') {
      index = table.findIndex(id);
    } else {
      const cleanId = String(id).trim();
      index = table.findIndex(r => r.id === cleanId);
      if (index === -1 && tableName === 'warranties') {
        index = table.findIndex(r =>
          r.protocol === cleanId ||
          (r.protocol && (r.protocol.endsWith(`-${cleanId}`) || r.protocol.endsWith(cleanId))) ||
          (r.id && r.id.endsWith(cleanId))
        );
      }
    }
    if (index === -1) return null;
    const realId = table[index].id;
    const updated = { ...table[index], ...updates, updated_at: new Date().toISOString() };
    table[index] = updated;

    if (tableName === 'warranties') {
      this.indices.warranties_id.set(realId, updated);
      if (updated.protocol) this.indices.warranties_protocol.set(updated.protocol, updated);
    } else if (tableName === 'users') {
      this.indices.users_id.set(realId, updated);
      if (updated.email) this.indices.users_email.set(updated.email.toLowerCase(), updated);
    } else if (tableName === 'suppliers') {
      this.indices.suppliers_id.set(realId, updated);
      if (updated.cnpj) this.indices.suppliers_cnpj.set(updated.cnpj.replace(/\D/g, ''), updated);
    } else if (tableName === 'carriers') {
      this.indices.carriers_id.set(realId, updated);
      if (updated.cnpj) this.indices.carriers_cnpj.set(updated.cnpj.replace(/\D/g, ''), updated);
    }

    if (this.usePostgres) this._queuePostgresOp('upsert', tableName, updated);
    this.save();
    return updated;
  }

  delete(tableName, id) {
    const table = this.tables[tableName];
    if (!table) return false;
    const cleanId = String(id).trim();
    let index = table.findIndex(r => r.id === cleanId || r.protocol === cleanId);
    if (index === -1 && tableName === 'warranties') {
      index = table.findIndex(r =>
        (r.protocol && (r.protocol.endsWith(`-${cleanId}`) || r.protocol.endsWith(cleanId))) ||
        (r.id && r.id.endsWith(cleanId))
      );
    }
    if (index === -1) return false;
    const deletedRecord = table[index];
    table.splice(index, 1);
    this.rebuildIndices();
    if (this.usePostgres) this._queuePostgresOp('delete', tableName, deletedRecord);
    this.save(true);
    return true;
  }

  findById(tableName, id) {
    if (!id) return null;
    const cleanId = String(id).trim();
    if (tableName === 'warranties') {
      if (this.indices.warranties_id.has(cleanId)) return this.indices.warranties_id.get(cleanId);
      if (this.indices.warranties_protocol.has(cleanId)) return this.indices.warranties_protocol.get(cleanId);
      return (this.tables.warranties || []).find(w =>
        w.id === cleanId ||
        w.protocol === cleanId ||
        (w.protocol && (w.protocol.endsWith(`-${cleanId}`) || w.protocol.endsWith(cleanId))) ||
        (w.id && w.id.endsWith(cleanId))
      ) || null;
    }
    if (tableName === 'users' && this.indices.users_id.has(cleanId)) return this.indices.users_id.get(cleanId);
    if (tableName === 'suppliers' && this.indices.suppliers_id.has(cleanId)) return this.indices.suppliers_id.get(cleanId);
    if (tableName === 'carriers' && this.indices.carriers_id.has(cleanId)) return this.indices.carriers_id.get(cleanId);
    return this.tables[tableName]?.find(r => r.id === cleanId) || null;
  }

  find(tableName, predicate = () => true) {
    return (this.tables[tableName] || []).filter(predicate);
  }

  findOne(tableName, predicate) {
    return (this.tables[tableName] || []).find(predicate) || null;
  }

  count(tableName, predicate = () => true) {
    return (this.tables[tableName] || []).filter(predicate).length;
  }

  clearAll() {
    if (this.usePostgres) {
      for (const tableName of [...TABLE_NAMES].reverse()) {
        for (const record of this.tables[tableName]) this._queuePostgresOp('delete', tableName, record);
      }
    }
    for (const key of Object.keys(this.tables)) {
      this.tables[key] = [];
    }
    this._sequenceCounter = 0;
    this.rebuildIndices();
    this.save(true);
  }
}

export const db = new RelationalDatabase();
if (db.usePostgres) await db.initPostgres();
else await db.loadRemoteSnapshot().catch(() => {});
