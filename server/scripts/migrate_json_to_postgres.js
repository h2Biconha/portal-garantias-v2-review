import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const { Pool } = pg;
const here = path.dirname(fileURLToPath(import.meta.url));
const confirm = process.argv.includes('--apply') && process.argv.includes('--confirm=IMPORTAR_JSON_PARA_POSTGRES');
const dbPath = process.env.DB_FILE;
if (!dbPath) throw new Error('Defina DB_FILE com o caminho da base JSON que será migrada. A base operacional embutida não é selecionada automaticamente.');
if (!process.env.DATABASE_URL) throw new Error('Defina DATABASE_URL para o PostgreSQL de destino.');
const resolvedDb = path.resolve(process.cwd(), dbPath);
if (!fs.existsSync(resolvedDb)) throw new Error(`Base JSON não encontrada: ${resolvedDb}`);
const data = JSON.parse(fs.readFileSync(resolvedDb, 'utf8'));
const orderedTables = ['suppliers', 'carriers', 'users', 'defect_codes', 'warranties', 'file_records', 'audit_logs'];
const counts = Object.fromEntries(orderedTables.map(name => [name, Array.isArray(data[name]) ? data[name].length : 0]));
console.log('Prévia da migração JSON → PostgreSQL');
console.log(JSON.stringify({ arquivo: resolvedDb, registros: counts, modo: confirm ? 'APLICAR' : 'DRY RUN' }, null, 2));
if (!confirm) {
  console.log('Nenhum dado foi gravado. Revise o arquivo e use --apply --confirm=IMPORTAR_JSON_PARA_POSTGRES para executar.');
  process.exit(0);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: true } : undefined });
const aliases = { items: 'items_json', photos: 'photos_json', internal_notes: 'internal_notes_json' };
const boolFields = new Set(['active', 'disassembly_acknowledged', 'is_laudo_restricted']);
const toBoolean = value => typeof value === 'string' ? ['true', '1', 't', 'yes'].includes(value.trim().toLowerCase()) : Boolean(value);
const jsonFields = new Set(['items_json', 'photos_json', 'internal_notes_json', 'delivery_history_json']);
const client = await pool.connect();
try {
  await client.query('BEGIN');
  const schema = fs.readFileSync(path.resolve(here, '../db/schema.sql'), 'utf8');
  await client.query(schema);
  for (const table of orderedTables) {
    const rows = Array.isArray(data[table]) ? data[table] : [];
    if (!rows.length) continue;
    const meta = await client.query(`SELECT column_name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = $1`, [table]);
    const allowed = new Set(meta.rows.map(row => row.column_name));
    if (!allowed.size) throw new Error(`A tabela ${table} não foi criada no schema atual.`);
    for (const record of rows) {
      const values = {};
      for (const [sourceKey, raw] of Object.entries(record)) {
        const key = aliases[sourceKey] || sourceKey;
        if (allowed.has(key) && key !== 'extra_json') {
          if (boolFields.has(key) && raw !== null && raw !== undefined) values[key] = toBoolean(raw);
          else if (jsonFields.has(key) && raw !== null && typeof raw !== 'string') values[key] = JSON.stringify(raw);
          else values[key] = raw;
        }
      }
      if (allowed.has('extra_json')) values.extra_json = JSON.stringify(record);
      const columns = Object.keys(values);
      const placeholders = columns.map((_, i) => `$${i + 1}`);
      const sql = `INSERT INTO ${table} (${columns.map(c => `"${c}"`).join(', ')}) VALUES (${placeholders.join(', ')})`;
      await client.query(sql, columns.map(c => values[c]));
    }
  }
  await client.query('COMMIT');
  console.log('Migração concluída. Nenhuma linha duplicada foi ignorada; qualquer conflito cancela toda a transação.');
} catch (error) {
  await client.query('ROLLBACK').catch(() => {});
  throw error;
} finally {
  client.release();
  await pool.end();
}
