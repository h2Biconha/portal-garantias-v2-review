import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_FILE
  ? path.resolve(here, '..', process.env.DB_FILE)
  : path.resolve(here, '..', 'db', 'borgwarner_garantias.json');
const source = process.argv[2] ? path.resolve(process.argv[2]) : '';
if (!source || !fs.existsSync(source)) throw new Error('Informe um arquivo de backup existente.');
const parsed = JSON.parse(fs.readFileSync(source, 'utf8'));
if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.warranties)) {
  throw new Error('Backup invalido: tabelas users e warranties sao obrigatorias.');
}
fs.copyFileSync(source, dbPath);
console.log(`[RESTORE] Banco restaurado de: ${source}`);
