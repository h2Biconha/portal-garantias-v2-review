import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../../');
const serverDir = path.resolve(__dirname, '../');

console.log('[INFO] Iniciando Verificacao Sintatica Universal AST do Portal BorgWarner...');

let errorsFound = 0;
let checkedFiles = 0;

function checkInlineScript(code, filename, label = '') {
  try {
    // Envolver em async function para permitir await top-level se presente
    new vm.Script(`async function __syntaxCheck__() {\n${code}\n}`, { filename });
    return true;
  } catch (err) {
    console.error(`[ERRO] Falha de sintaxe em ${filename} ${label}:`, err.message);
    errorsFound++;
    return false;
  }
}

function scanHtmlFile(filePath) {
  checkedFiles++;
  const content = fs.readFileSync(filePath, 'utf8');
  const scriptRegex = /<script(?![^>]*\bsrc\b)[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let count = 0;
  while ((match = scriptRegex.exec(content)) !== null) {
    count++;
    checkInlineScript(match[1], filePath, `(script inline #${count})`);
  }
}

function scanJsFile(filePath) {
  checkedFiles++;
  try {
    execSync(`node --check "${filePath}"`, { stdio: 'pipe' });
  } catch (err) {
    console.error(`[ERRO] Falha de sintaxe em ${filePath}:`, err.stderr?.toString() || err.message);
    errorsFound++;
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '.git', 'backups', 'chunks', '.system_generated', 'scratch'].includes(entry.name)) {
        walkDir(fullPath);
      }
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.html') {
        scanHtmlFile(fullPath);
      } else if (ext === '.js' || ext === '.mjs') {
        scanJsFile(fullPath);
      }
    }
  }
}

// Inspecionar arquivos do servidor BorgWarner
walkDir(serverDir);

// Inspecionar arquivos HTML/JS na raiz se existentes
if (fs.existsSync(projectRoot)) {
  const rootEntries = fs.readdirSync(projectRoot, { withFileTypes: true });
  for (const e of rootEntries) {
    if (e.isFile()) {
      const ext = path.extname(e.name).toLowerCase();
      const p = path.join(projectRoot, e.name);
      if (ext === '.html') scanHtmlFile(p);
      else if (ext === '.js') scanJsFile(p);
    }
  }
}

console.log(`\n[RELATORIO] Total de arquivos inspecionados: ${checkedFiles}`);
if (errorsFound === 0) {
  console.log('[SUCESSO] 100% dos arquivos JavaScript e scripts inline estao livres de erros de sintaxe!\n');
  process.exit(0);
} else {
  console.error(`[FALHA] Foram encontrados ${errorsFound} erro(s) de sintaxe. Corrija-os antes de prosseguir!\n`);
  process.exit(1);
}
