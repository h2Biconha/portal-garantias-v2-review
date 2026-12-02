import assert from 'node:assert';
import { generateLaudoHtml } from './services/laudoGenerator.js';
import { db } from './db/database.js';
import { DEFAULT_RAFAEL_SIGNATURE } from './config.js';

console.log('[TEST] Iniciando verificacao da assinatura digital desenhada...');

// 1. Verificar analista default tem assinatura em data:image
const analyst = db.findById('users', 'usr_analista_rafael');
assert(analyst, 'Analista Rafael Nunes deve existir');
assert(analyst.signature && analyst.signature.startsWith('data:image/'), 'Rafael Nunes deve possuir assinatura em data:image');
console.log('[TEST] Assinatura desenhada do analista Rafael Nunes confirmada no banco.');

// 2. Verificar geracao do laudo com assinatura desenhada herdada do analista
const warrantySample = {
  id: 'gar_test_sig',
  warranty_result: 'IMPROCEDENTE',
  status: 'LAUDO_EMITIDO_IMPROCEDENTE',
  technical_analyst_id: 'usr_analista_rafael',
  technical_analyst_name: 'Rafael Nunes',
  technical_analyst_title: 'Analista de Qualidade',
  laudo_signed_at: new Date().toISOString()
};

const html = generateLaudoHtml(warrantySample, null);
assert(html.includes('<img src="data:image/'), 'Laudo deve conter tag img com src data:image');
assert(html.includes('alt="Assinatura Digital"'), 'Tag img deve ter alt Assinatura Digital');
assert(html.includes('Chancela Digital BorgWarner Form PIG 10.02.05-02-01'), 'Laudo deve conter texto da chancela digital');
console.log('[TEST] HTML do Laudo Form PIG com assinatura desenhada e chancela digital aprovado com sucesso!');

// 3. Verificar laudo com assinatura personalizada direta na garantia
const customSig = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const warrantyCustom = {
  ...warrantySample,
  technical_analyst_signature: customSig
};
const htmlCustom = generateLaudoHtml(warrantyCustom, null);
assert(htmlCustom.includes(customSig), 'Laudo deve renderizar a assinatura personalizada passada na garantia');
console.log('[TEST] Assinatura desenhada personalizada validada com sucesso no laudo.');

console.log('[TEST] TODOS OS TESTES DE ASSINATURA DIGITAL FORAM APROVADOS COM SUCESSO!');
