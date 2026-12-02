import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_FILE
  ? path.resolve(here, '..', process.env.DB_FILE)
  : path.resolve(here, '..', 'db', 'borgwarner_garantias.json');
const backupDir = path.resolve(process.env.BACKUP_DIR || path.resolve(here, '..', 'backups'));

if (!fs.existsSync(dbPath)) throw new Error(`Banco nao encontrado: ${dbPath}`);
fs.mkdirSync(backupDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const target = path.join(backupDir, `borgwarner_garantias_${stamp}.json`);
fs.copyFileSync(dbPath, target);
console.log(`[BACKUP] Criado: ${target}`);
