import http from 'node:http';
import { app } from './server.js';
import { db } from './db/database.js';
import { hashPassword } from './utils/password.js';

async function runDynamicDiagnosisTest() {
  console.log('🧪 Iniciando Verificação do Diagnóstico Dinâmico de Bancada e Decisão no Laudo...');

  const server = http.createServer(app);
  const PORT = 3125;

  await new Promise((resolve) => server.listen(PORT, resolve));
  const baseUrl = `http://localhost:${PORT}`;

  function request(method, path, body = null, token = null) {
    return new Promise((resolve, reject) => {
      const url = new URL(path, baseUrl);
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const req = http.request(url, { method, headers }, (res) => {
        let data = '';
        res.on('data', chunk => { data += chunk; });
        res.on('end', () => {
          let parsed;
          try { parsed = JSON.parse(data); } catch (_) { parsed = data; }
          resolve({ status: res.statusCode, body: parsed });
        });
      });
      req.on('error', reject);
      if (body) req.write(JSON.stringify(body));
      req.end();
    });
  }

  try {
    // 1. Login Analista de Qualidade
    const loginRes = await request('POST', '/api/auth/login', {
      email: 'rafael.nunes@borgwarner.com',
      password: '123456'
    });
    const token = loginRes.body.token || loginRes.body.access_token;
    if (!token) throw new Error('Falha no login do analista');
    console.log('✅ 1. Login do Analista de Qualidade efetuado');

    // 2. Consulta Catálogo Dinâmico de Turbos e Thermal
    const turboCodesRes = await request('GET', '/api/qualidade/defect-codes?product_line=TURBOS', null, token);
    const turboCodes = turboCodesRes.body.codes || turboCodesRes.body.defect_codes;
    const lcCode = turboCodes.find(c => c.code === 'LC');
    if (!lcCode || !Array.isArray(lcCode.items) || lcCode.items.length < 3) {
      throw new Error('Código LC com itens da planilha não encontrado em Turbos');
    }
    console.log(`✅ 2. Catálogo de Turbos carregado com sucesso (${turboCodes.length} códigos, LC possui ${lcCode.items.length} itens)`);

    const thermalCodesRes = await request('GET', '/api/qualidade/defect-codes?product_line=THERMAL', null, token);
    const thermalCodes = thermalCodesRes.body.codes || thermalCodesRes.body.defect_codes;
    const etCode = thermalCodes.find(c => c.code === 'ET');
    if (!etCode || !etCode.technical_opinion) {
      throw new Error('Código ET com parecer da planilha não encontrado em Thermal');
    }
    console.log(`✅ 3. Catálogo Thermal carregado com sucesso (${thermalCodes.length} códigos, ET com parecer oficial validado)`);

    // 3. Teste em Garantia: Salvar Diagnóstico LC (01) e Decisão IMPROCEDENTE
    const testWarranty = {
      id: `war_test_diag_${Date.now()}`,
      protocol: `BW-2026-DIAG-${Date.now().toString().slice(-4)}`,
      supplier_id: 'sup_0001',
      applicant_name: 'Mecânico Teste Bancada',
      customer_name: 'Distribuidor Teste Pericial',
      customer_cnpj: '11.222.333/0001-44',
      product_line: 'TURBOS',
      product_type: 'TURBO_NOVO',
      part_number: '14879880000',
      serial_number: '2603 A 999999 022',
      status: 'RECEBIDO_FISICAMENTE',
      claimed_defect_code: 'VO',
      claimed_defect_description: 'Vazamento de óleo',
      physical_receipt_date: new Date().toISOString(),
      created_at: new Date().toISOString()
    };
    db.insert('warranties', testWarranty);

    const selectedLc01 = lcCode.items[0]; // LC (01)
    const bancadaRes = await request('POST', `/api/qualidade/warranties/${testWarranty.id}/emitir-laudo`, {
      result: 'IMPROCEDENTE',
      diagnostic_code: selectedLc01.item,
      diagnostic_description: selectedLc01.title,
      technical_opinion: selectedLc01.text,
      photos: []
    }, token);

    if (bancadaRes.status !== 200) {
      throw new Error(`Falha ao emitir laudo: ${JSON.stringify(bancadaRes.body)}`);
    }
    console.log('✅ 4. Laudo emitido com sucesso com código LC (01) e decisão IMPROCEDENTE');

    // 4. Verificar se a decisão e parecer foram salvos no HTML do laudo
    const laudoRes = await request('GET', `/api/warranties/${testWarranty.id}/laudo`, null, token);
    const laudoHtml = typeof laudoRes.body === 'string' ? laudoRes.body : (laudoRes.body.html || '');

    if (!laudoHtml.includes('LC (01)')) {
      throw new Error('Código LC (01) não encontrado na Seção 2 do Laudo HTML');
    }
    console.log('✅ 5. Seção 2 do Laudo exibe corretamente o código LC (01)');

    if (!laudoHtml.includes('desgaste excessivo indicando contaminação do óleo lubrificante')) {
      throw new Error('Texto oficial da perícia LC (01) não encontrado na Seção 3 do Laudo HTML');
    }
    console.log('✅ 6. Seção 3 do Laudo exibe o texto dinâmico completo da planilha oficial');

    if (!laudoHtml.includes('<span class="checkbox-box">X</span> IMPROCEDENTE')) {
      throw new Error('Marcação [X] IMPROCEDENTE não encontrada na Seção 5 do Laudo HTML');
    }
    console.log('✅ 7. Seção 5 do Laudo marca com [X] a decisão IMPROCEDENTE tomada na bancada');

    // 5. Teste com Decisão PROCEDENTE (Código DP)
    const procedRes = await request('POST', `/api/qualidade/warranties/${testWarranty.id}/emitir-laudo`, {
      result: 'PROCEDENTE',
      diagnostic_code: 'DP',
      diagnostic_description: 'Defeito no processo de fabricação do componente (PROCEDENTE)',
      technical_opinion: 'Inspeção pericial e ensaios metalográficos comprovaram desvio dimensional e defeito de processo de fabricação da fábrica BorgWarner. Garantia procedente autorizada.',
      photos: []
    }, token);

    const laudoProcRes = await request('GET', `/api/warranties/${testWarranty.id}/laudo`, null, token);
    const laudoProcHtml = typeof laudoProcRes.body === 'string' ? laudoProcRes.body : (laudoProcRes.body.html || '');

    if (!laudoProcHtml.includes('<span class="checkbox-box">X</span> PROCEDENTE')) {
      throw new Error('Marcação [X] PROCEDENTE não encontrada na Seção 5 após atualização para PROCEDENTE');
    }
    console.log('✅ 8. Seção 5 do Laudo marca com [X] a decisão PROCEDENTE após atualização');

    console.log('\n================================================================================');
    console.log('🏆 VERIFICAÇÃO CONCLUÍDA COM 100% DE SUCESSO!');
    console.log('================================================================================');
  } finally {
    server.close();
  }
}

runDynamicDiagnosisTest().catch(err => {
  console.error('❌ ERRO NO TESTE:', err);
  process.exit(1);
});
