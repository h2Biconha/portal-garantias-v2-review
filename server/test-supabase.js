import assert from 'node:assert';
import { uploadFileToSupabase, syncDbToSupabase, fetchDbFromSupabase } from './services/supabaseStorage.js';
import { db } from './db/database.js';

async function runSupabaseVerification() {
  console.log('[TESTE] Iniciando Verificacao de Integracao Supabase Storage...');

  // 1. Teste de Busca do Snapshot Remoto
  console.log('[TESTE] 1. Testando busca do banco no Supabase Storage...');
  const remoteSnapshot = await fetchDbFromSupabase(5000);
  assert.ok(remoteSnapshot !== null, 'Snapshot remoto do Supabase deve ser recuperado com sucesso');
  assert.ok(Array.isArray(remoteSnapshot.warranties), 'Snapshot remoto deve conter array warranties');
  console.log(`[SUCESSO] Snapshot recuperado com ${remoteSnapshot.warranties.length} garantias.`);

  // 2. Teste de Upload de Arquivo Binario (Evidencia Tecnica / PDF / Video)
  console.log('[TESTE] 2. Testando upload de arquivo binario para o Supabase...');
  const dummyBuffer = Buffer.from('BorgWarner Evidencia Tecnica de Teste - ' + new Date().toISOString(), 'utf-8');
  const dummyFilename = `teste_evidencia_${Date.now()}.txt`;
  const uploadResult = await uploadFileToSupabase(dummyBuffer, dummyFilename, 'text/plain');
  
  assert.strictEqual(uploadResult.success, true, 'Upload para o Supabase deve retornar success: true');
  assert.ok(uploadResult.url && uploadResult.url.includes(dummyFilename), 'URL publica permanente gerada com sucesso');
  console.log(`[SUCESSO] Upload validado! URL publica: ${uploadResult.url}`);

  // 3. Teste de Leitura da URL Publica Gerada
  console.log('[TESTE] 3. Testando acessibilidade da URL publica gerada...');
  const verifyRes = await fetch(uploadResult.url);
  assert.strictEqual(verifyRes.status, 200, 'Arquivo enviado deve responder com status 200 HTTP');
  const textFetched = await verifyRes.text();
  assert.ok(textFetched.includes('BorgWarner Evidencia Tecnica de Teste'), 'Conteudo verificado com precisao');
  console.log('[SUCESSO] URL publica acessivel e conteudo verificado.');

  // 4. Teste de Sincronizacao do Banco Relacional
  console.log('[TESTE] 4. Testando persistencia do banco relacional no Supabase...');
  const syncResult = await syncDbToSupabase(db.tables);
  assert.strictEqual(syncResult.success, true, 'Sincronizacao do banco deve retornar success: true');
  console.log(`[SUCESSO] Banco sincronizado no Supabase: ${syncResult.url}`);

  console.log('\n[CONCLUSAO] Todos os testes de persistencia no Supabase foram aprovados com 100% de exito!\n');
}

runSupabaseVerification().catch(err => {
  console.error('[FALHA] Erro na verificacao do Supabase:', err);
  process.exit(1);
});
