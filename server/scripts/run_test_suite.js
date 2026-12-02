import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverRoot = path.resolve(__dirname, '..');
const testFiles = [
  'test-api.js',
  'test-document-auth.js',
  'test-new-features.js',
  'test-e2e-workflow.js',
  'test-concurrency.js',
  'test-bench-dynamic-diagnosis.js',
  'test-interactive-functions.js'
];

const env = {
  ...process.env,
  NODE_ENV: 'test',
  SKIP_SUPABASE_SYNC: 'true',
  DB_FILE: 'db/test_db.json',
  JWT_SECRET: process.env.JWT_SECRET || 'test-only-secret-change-is-not-used-in-production'
};

for (const file of testFiles) {
  console.log(`\n[SUITE] ${file}`);
  const result = spawnSync(process.execPath, [path.join(serverRoot, file)], {
    cwd: serverRoot,
    env,
    stdio: 'inherit'
  });
  if (result.error) {
    console.error(`[FALHA] Nao foi possivel iniciar ${file}: ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`[FALHA] ${file} terminou com codigo ${result.status ?? result.signal}.`);
    process.exit(result.status || 1);
  }
}

console.log('\n[SUCESSO] Todas as suites de testes foram aprovadas.');
