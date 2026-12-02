import assert from 'node:assert';
import { createPresignedUploadUrl } from './services/supabaseStorage.js';

console.log('[TESTE] Iniciando teste ponta a ponta de Presigned Upload URL no Supabase Storage...');

async function runTest() {
  const testFilename = `test_presigned_${Date.now()}.txt`;
  const mimeType = 'text/plain';
  const testContent = `BorgWarner Test Presigned Upload Content - Timestamp: ${new Date().toISOString()}`;

  // 1. Gera URL pre-assinada
  console.log('1. Gerando URL pre-assinada...');
  const presignResult = await createPresignedUploadUrl(testFilename, mimeType);
  assert.strictEqual(presignResult.success, true, 'createPresignedUploadUrl deve retornar success: true');
  assert.ok(presignResult.uploadUrl, 'uploadUrl deve estar definida');
  assert.ok(presignResult.publicUrl, 'publicUrl deve estar definida');
  assert.ok(presignResult.filename, 'filename deve estar definido');
  console.log('[OK] URL pre-assinada gerada com sucesso:', presignResult.uploadUrl.slice(0, 80) + '...');

  // 2. Upload direto via PUT para a URL pre-assinada
  console.log('2. Realizando upload direto via PUT...');
  const putRes = await fetch(presignResult.uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': mimeType
    },
    body: Buffer.from(testContent, 'utf-8')
  });

  assert.strictEqual(putRes.status, 200, `Upload direto via PUT deve retornar HTTP 200 (retornou ${putRes.status})`);
  console.log('[OK] Upload direto concluido com status HTTP 200');

  // 3. Verificacao de leitura na URL publica
  console.log('3. Validando leitura da URL publica...');
  const publicRes = await fetch(presignResult.publicUrl);
  assert.strictEqual(publicRes.status, 200, `Leitura publica deve retornar HTTP 200 (retornou ${publicRes.status})`);
  const readText = await publicRes.text();
  assert.strictEqual(readText, testContent, 'Conteudo recuperado deve ser identico ao enviado');
  console.log('[OK] Conteudo validado com sucesso:', readText);

  console.log('\n[SUCESSO] Teste ponta a ponta de Upload Direto via Presigned URL concluido com 100% de exito!');
}

runTest().catch(err => {
  console.error('[FALHA] Erro no teste de presigned upload:', err);
  process.exit(1);
});
