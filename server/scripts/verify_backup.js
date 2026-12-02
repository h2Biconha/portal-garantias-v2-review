import fs from 'node:fs';
import path from 'node:path';
const file = path.resolve(process.argv[2] || '');
if (!file || !fs.existsSync(file)) throw new Error('Informe um backup existente.');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
for (const table of ['users', 'suppliers', 'carriers', 'warranties', 'audit_logs']) {
  if (!Array.isArray(data[table])) throw new Error(`Tabela ausente no backup: ${table}`);
}
console.log(`[BACKUP] Valido: ${file}`);
