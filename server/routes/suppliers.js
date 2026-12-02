import express from 'express';
import crypto from 'node:crypto';
import multer from 'multer';
import ExcelJS from 'exceljs';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

export const suppliersRouter = express.Router();
suppliersRouter.use(authenticate, authorizeRoles('ADMIN'));

const fields = ['cnpj', 'company_name', 'trade_name', 'state', 'city', 'address', 'contact_name', 'contact_email', 'contact_phone'];
const aliases = {
  cnpj: 'cnpj', razao_social: 'company_name', empresa: 'company_name', company_name: 'company_name',
  filial: 'trade_name', nome_fantasia: 'trade_name', trade_name: 'trade_name', uf: 'state', estado: 'state', state: 'state',
  cidade: 'city', city: 'city', endereco: 'address', address: 'address', contato: 'contact_name', nome_contato: 'contact_name', contact_name: 'contact_name',
  email: 'contact_email', email_contato: 'contact_email', contact_email: 'contact_email', telefone: 'contact_phone', telefone_contato: 'contact_phone', contact_phone: 'contact_phone'
};

function normalizeKey(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function validate(raw) {
  const item = Object.fromEntries(fields.map(key => [key, String(raw[key] ?? '').trim()]));
  item.cnpj = item.cnpj.replace(/\D/g, '');
  item.state = item.state.toUpperCase();
  item.contact_email = item.contact_email.toLowerCase();
  if (item.cnpj.length !== 14) return { error: 'CNPJ deve ter 14 dígitos.' };
  const missing = fields.filter(key => !item[key]);
  if (missing.length) return { error: `Campos obrigatórios ausentes: ${missing.join(', ')}.` };
  if (!/^[A-Z]{2}$/.test(item.state)) return { error: 'UF deve ter duas letras.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.contact_email)) return { error: 'E-mail de contato inválido.' };
  item.default_carrier_id = raw.default_carrier_id || null;
  if (item.default_carrier_id && !db.findById('carriers', item.default_carrier_id)) return { error: 'Transportadora padrão não cadastrada.' };
  return { item };
}

function parseCsv(text) {
  const rows = []; let row = []; let cell = ''; let quoted = false;
  const separator = (text.split(/\r?\n/, 1)[0].match(/;/g) || []).length > (text.split(/\r?\n/, 1)[0].match(/,/g) || []).length ? ';' : ',';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted;
    } else if (char === separator && !quoted) { row.push(cell); cell = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); if (row.some(v => String(v).trim())) rows.push(row);
      row = []; cell = '';
    } else cell += char;
  }
  if (quoted) throw new Error('CSV possui aspas sem fechamento.');
  row.push(cell); if (row.some(v => String(v).trim())) rows.push(row);
  return rows;
}

function mappedRows(rows) {
  if (rows.length < 2) throw new Error('A planilha precisa ter cabeçalho e ao menos uma filial.');
  const headers = rows[0].map(value => aliases[normalizeKey(value)] || null);
  const missing = fields.filter(key => !headers.includes(key));
  if (missing.length) throw new Error(`Colunas obrigatórias ausentes: ${missing.join(', ')}.`);
  return rows.slice(1).map((values, index) => ({ line: index + 2, item: Object.fromEntries(headers.map((key, i) => [key, values[i]]).filter(([key]) => key)) }));
}

suppliersRouter.get('/', (_req, res) => res.json({ suppliers: db.find('suppliers'), total: db.count('suppliers') }));

suppliersRouter.post('/', (req, res) => {
  const { item, error } = validate(req.body);
  if (error) return res.status(400).json({ error });
  if (db.findOne('suppliers', s => s.cnpj.replace(/\D/g, '') === item.cnpj)) return res.status(409).json({ error: 'CNPJ já cadastrado.' });
  const supplier = { id: `sup_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`, ...item, created_at: new Date().toISOString() };
  db.insert('suppliers', supplier);
  return res.status(201).json({ supplier });
});

suppliersRouter.put('/:id', (req, res) => {
  const current = db.findById('suppliers', req.params.id);
  if (!current) return res.status(404).json({ error: 'Filial não encontrada.' });
  const { item, error } = validate({ ...current, ...req.body });
  if (error) return res.status(400).json({ error });
  if (db.findOne('suppliers', s => s.id !== current.id && s.cnpj.replace(/\D/g, '') === item.cnpj)) return res.status(409).json({ error: 'CNPJ já cadastrado.' });
  const supplier = db.update('suppliers', current.id, item);
  return res.json({ supplier });
});

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
suppliersRouter.post('/import', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Selecione uma planilha CSV ou XLSX.' });
  const ext = req.file.originalname.toLowerCase().split('.').pop();
  if (!['csv', 'xlsx'].includes(ext)) return res.status(400).json({ error: 'Formato aceito: .csv ou .xlsx.' });
  try {
    let rows;
    if (ext === 'csv') rows = parseCsv(req.file.buffer.toString('utf8').replace(/^\uFEFF/, ''));
    else {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(req.file.buffer);
      const sheet = workbook.worksheets[0];
      if (!sheet) throw new Error('Planilha XLSX vazia.');
      rows = sheet.getSheetValues().slice(1).map(row => (row || []).slice(1).map(value => typeof value === 'object' && value !== null ? (value.text ?? value.result ?? '') : value));
      rows = rows.filter(row => row.some(value => String(value ?? '').trim()));
    }
    const mapped = mappedRows(rows);
    const existing = new Set(db.find('suppliers').map(s => s.cnpj.replace(/\D/g, '')));
    const seen = new Set(); const valid = []; const errors = [];
    for (const { line, item: raw } of mapped) {
      const { item, error } = validate(raw);
      if (error) errors.push({ line, error });
      else if (existing.has(item.cnpj) || seen.has(item.cnpj)) errors.push({ line, error: `CNPJ duplicado: ${item.cnpj}.` });
      else { seen.add(item.cnpj); valid.push(item); }
    }
    if (errors.length) return res.status(422).json({ error: 'Importação cancelada; corrija as linhas indicadas.', errors });
    const suppliers = valid.map(item => ({ id: `sup_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`, ...item, created_at: new Date().toISOString() }));
    for (const supplier of suppliers) db.insert('suppliers', supplier);
    return res.status(201).json({ imported: suppliers.length, suppliers });
  } catch (err) { return res.status(400).json({ error: err.message }); }
});
