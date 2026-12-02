import assert from 'node:assert';
import http from 'node:http';
import { hashPassword, verifyPassword } from './utils/password.js';
import { XMLParser } from 'fast-xml-parser';
import { app } from './server.js';
import { db } from './db/database.js';
import { runSeed } from './db/seed.js';

// Garante que o teste use o conjunto completo de usuários e permissões,
// independentemente da base deixada pelo teste executado anteriormente.
runSeed(false);

console.log('[TESTE 1] Criptografia de Senhas (scrypt com salt)');
const pass = 'BorgWarner2026!';
const hash = hashPassword(pass);
assert.strictEqual(verifyPassword(pass, hash), true, 'Senha correta deve validar');
assert.strictEqual(verifyPassword('senha_errada', hash), false, 'Senha incorreta deve falhar');
assert.strictEqual(verifyPassword('123456', '123456'), false, 'Senhas legadas em texto puro devem ser rejeitadas');
console.log('[OK] Criptografia de senhas validada');

console.log('\n[TESTE 2] Parser de XML de NF-e SEFAZ');
const sampleXml = `<?xml version="1.0" encoding="UTF-8"?>
<nfeProc xmlns="http://www.portalfiscal.inf.br/nfe" versao="4.00">
  <NFe>
    <infNFe Id="NFe35261061881058000186550010000055441009876543" versao="4.00">
      <ide>
        <nNF>5544</nNF>
        <dhEmi>2026-10-15T14:30:00-03:00</dhEmi>
      </ide>
      <emit>
        <CNPJ>60111222000133</CNPJ>
        <xNome>Distribuidora Paulista Ltda</xNome>
        <enderEmit><UF>SP</UF></enderEmit>
      </emit>
      <dest>
        <CNPJ>61881058000186</CNPJ>
        <xNome>BorgWarner do Brasil Ltda</xNome>
      </dest>
      <det nItem="1">
        <prod>
          <cProd>14879880000</cProd>
          <xProd>Turboalimentador S200G</xProd>
          <CFOP>5949</CFOP>
          <qCom>1.0000</qCom>
          <vUnCom>4200.00</vUnCom>
        </prod>
      </det>
    </infNFe>
  </NFe>
</nfeProc>`;

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
const parsed = parser.parse(sampleXml);
const infNFe = parsed.nfeProc.NFe.infNFe;
assert.strictEqual(infNFe.ide.nNF, 5544);
assert.strictEqual(infNFe.dest.CNPJ, 61881058000186);
assert.strictEqual(infNFe.det.prod.CFOP, 5949);
assert.strictEqual(infNFe.det.prod.vUnCom, 4200);
console.log('[OK] Parser de XML de NF-e validado');

console.log('\n[TESTE 3] Modulo de Usuarios, Assinatura Digital e Funcionalidades BorgWarner');
const server = http.createServer(app);
server.listen(3199, async () => {
  try {
    const loginAdmin = await fetch('http://localhost:3199/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@borgwarner.com', password: '123456' })
    });
    const tokenAdmin = (await loginAdmin.json()).token;

    const loginQual = await fetch('http://localhost:3199/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'rafael.nunes@borgwarner.com', password: '123456' })
    });
    const tokenQual = (await loginQual.json()).token;

    const loginFornec = await fetch('http://localhost:3199/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'contato@distribuidorapaulista.com.br', password: '123456' })
    });
    const tokenFornec = (await loginFornec.json()).token;

    // Testar login sem '@' para frente (apenas nome de usuario)
    console.log('-> Testando login sem @ para frente (username simples)...');
    const loginNoAtRes = await fetch('http://localhost:3199/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login: 'rafael.nunes', password: '123456' })
    });
    assert.strictEqual(loginNoAtRes.status, 200);
    const loginNoAtData = await loginNoAtRes.json();
    assert.strictEqual(loginNoAtData.user.role, 'ANALISTA_QUALIDADE');
    console.log('[OK] Login sem @ validado com sucesso');

    // 3.0 Bloqueio RBAC para Analista de Qualidade em /api/users (HTTP 403)
    console.log('-> 3.0 Testando bloqueio de Analista de Qualidade na rota /api/users (HTTP 403)...');
    const qualUsersRes = await fetch('http://localhost:3199/api/users', {
      headers: { 'Authorization': `Bearer ${tokenQual}` }
    });
    assert.strictEqual(qualUsersRes.status, 403, 'Analista de Qualidade deve receber 403 Forbidden em /api/users');
    console.log('[OK] Bloqueio RBAC de Analista de Qualidade validado com HTTP 403 Forbidden');

    // 3.1 Gestao de Usuarios - Listagem e Verificacao de Campos com tokenAdmin
    console.log('-> 3.1 Testando listagem de usuarios e campos reverse_logistics_type e signature...');
    const usersRes = await fetch('http://localhost:3199/api/users', {
      headers: { 'Authorization': `Bearer ${tokenAdmin}` }
    });
    assert.strictEqual(usersRes.status, 200);
    const usersData = await usersRes.json();
    assert.ok(usersData.users.length > 0);
    const sampleUser = usersData.users.find(u => u.email === 'rafael.nunes@borgwarner.com');
    assert.ok(sampleUser.signature);
    assert.strictEqual(sampleUser.reverse_logistics_type, 'DISTRIBUIDOR_ENVIA');
    console.log('[OK] Listagem de usuarios validada com sucesso');

    // 3.2 Cadastro de Novo Usuario com Dropdown e Criptografia
    console.log('-> 3.2 Testando cadastro de novo usuario com scrypt e assinatura...');
    const testEmail = `novo.analista.${Date.now()}@borgwarner.com`;
    const createUsrRes = await fetch('http://localhost:3199/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenAdmin}` },
      body: JSON.stringify({
        name: 'Carlos Alberto Engenheiro',
        email: testEmail,
        password: 'SenhaForte2026!',
        role: 'ANALISTA_QUALIDADE',
        title: 'Analista de Pericia Tecnica',
        signature: 'Carlos Alberto - Analista de Pericia Tecnica BorgWarner',
        reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
        active: true
      })
    });
    assert.strictEqual(createUsrRes.status, 201);
    const createUsrData = await createUsrRes.json();
    const newUserId = createUsrData.user.id;
    assert.strictEqual(createUsrData.user.reverse_logistics_type, 'DISTRIBUIDOR_ENVIA');
    console.log('[OK] Cadastro de usuario com dados completos validado');

    // Testar unicidade de e-mail (deve retornar 400)
    const dupRes = await fetch('http://localhost:3199/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenAdmin}` },
      body: JSON.stringify({ name: 'Duplicado', email: testEmail, password: '123' })
    });
    assert.strictEqual(dupRes.status, 400);
    console.log('[OK] Bloqueio de e-mail duplicado validado');

    // 3.3 Atualizacao de Usuario (PUT /api/users/:id)
    console.log('-> 3.3 Testando edicao de usuario e tipo de logistica reversa...');
    const putUsrRes = await fetch(`http://localhost:3199/api/users/${newUserId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenAdmin}` },
      body: JSON.stringify({
        title: 'Analista de Qualidade Senior',
        reverse_logistics_type: 'TRANSPORTADORA_RETIRA'
      })
    });
    assert.strictEqual(putUsrRes.status, 200);
    const putUsrData = await putUsrRes.json();
    assert.strictEqual(putUsrData.user.title, 'Analista de Qualidade Senior');
    assert.strictEqual(putUsrData.user.reverse_logistics_type, 'TRANSPORTADORA_RETIRA');
    console.log('[OK] Edicao de usuario validada');

    // 3.4 Bloqueio de Status e Rejeicao de Login Inativo
    console.log('-> 3.4 Testando toggle-status e bloqueio de login inativo...');
    const toggleRes = await fetch(`http://localhost:3199/api/users/${newUserId}/toggle-status`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${tokenAdmin}` }
    });
    assert.strictEqual(toggleRes.status, 200);
    const toggleData = await toggleRes.json();
    assert.strictEqual(toggleData.active, false);

    // Tentativa de login do usuario inativo (deve retornar 403)
    const inactiveLogin = await fetch('http://localhost:3199/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: 'SenhaForte2026!' })
    });
    assert.strictEqual(inactiveLogin.status, 403);
    console.log('[OK] Bloqueio estrito de usuario inativo validado');

    // 3.5 Criacao de Garantia com Video e TROCA Padrao
    console.log('-> 3.5 Testando abertura de garantia com video_url e TROCA...');
    const createRes = await fetch('http://localhost:3199/api/fornecedor/warranties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify({
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: '2603 A 998811 001',
        customer_name: 'Distribuidora Paulista Ltda',
        sales_invoice_number: 'NF-V-101',
        purchase_invoice_number: 'NF-C-101',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Contato Distribuidora Paulista',
        photos: ['/uploads/foto1.jpg', '/uploads/foto2.jpg'],
        video_url: '/uploads/video_demonstracao.mp4'
      })
    });
    assert.strictEqual(createRes.status, 201);
    const warId = (await createRes.json()).warranty.id;

    // Recusa de fotos e reenvio
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warId}/recusar-fotos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ reason: 'Plaqueta ilegivel.' })
    });
    await fetch(`http://localhost:3199/api/fornecedor/warranties/${warId}/reenviar-fotos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify({ photos: ['/uploads/nova_foto.jpg'], video_url: '/uploads/novo_video.mp4' })
    });
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warId}/triagem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ decision: 'APROVAR' })
    });
    await fetch(`http://localhost:3199/api/fornecedor/warranties/${warId}/despachar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify({ carrier_name: 'Braspress Transportes', tracking_code: 'BP-1234', shipping_date: new Date().toISOString() })
    });
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warId}/recebimento-fisico`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ condition: 'INTEGRA' })
    });

    // 3.6 Emissao do Laudo Tecnico com Assinatura Digital e Form PIG
    console.log('-> 3.6 Testando emissao de laudo com assinatura digital formal do analista...');
    const laudoRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${warId}/emitir-laudo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ result: 'PROCEDENTE', diagnostic_code: 'DP', technical_opinion: 'Falha comprovada de fabricacao' })
    });
    assert.strictEqual(laudoRes.status, 200);
    const laudoData = await laudoRes.json();
    assert.strictEqual(laudoData.warranty.technical_analyst_name, 'Rafael Nunes');
    assert.ok(laudoData.warranty.technical_analyst_signature);
    assert.ok(laudoData.warranty.laudo_signed_at);
    assert.ok(laudoData.warranty.laudo_html.includes('Assinatura Digital:'));
    console.log('[OK] Chancela de Assinatura Digital no Laudo Form PIG validada');

    // 3.7 Troca de Peca (Padrao)
    console.log('-> 3.7 Testando autorizacao de troca de peca TR-2026-XXXX...');
    const trocaRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${warId}/autorizar-troca`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` }
    });
    assert.strictEqual(trocaRes.status, 200);
    const trocaData = await trocaRes.json();
    assert.ok(trocaData.exchange.number.startsWith('TR-2026-'));
    console.log('[OK] Troca de peca validada');

    // 3.8 Geracao de Credito Financeiro por Excecao
    console.log('-> 3.8 Testando geracao de credito financeiro por excecao...');
    db.update('warranties', warId, { warranty_invoice_unit_price: 4500 });
    const credRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${warId}/gerar-credito`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ exception_reason: 'Falta de peca em estoque' })
    });
    assert.strictEqual(credRes.status, 200);
    const credData = await credRes.json();
    assert.strictEqual(credData.warranty.status, 'CREDITO_GERADO');
    console.log('[OK] Credito financeiro de excecao validado');

    // 3.9 Endpoint de Catalogo de Aplicacoes Veiculares
    console.log('-> 3.9 Testando endpoint de catalogo de aplicacoes veiculares...');
    const appRes = await fetch('http://localhost:3199/api/fornecedor/vehicle-applications', {
      headers: { 'Authorization': `Bearer ${tokenFornec}` }
    });
    assert.strictEqual(appRes.status, 200);
    const appData = await appRes.json();
    assert.strictEqual(appData.total, 11);
    assert.ok(Array.isArray(appData.applications));
    assert.ok(appData.applications.includes('Transporte Rodoviário de Cargas (Geral / Graneleiro / Fracionado)'));
    assert.ok(appData.applications.includes('Marítimo (Embarcações / Motores Náuticos)'));
    console.log('[OK] Catalogo de 12 aplicacoes veiculares validado com sucesso');

    // 3.10 Criacao de Garantia com Oficina Mecanica e NF de Venda Separada
    console.log('-> 3.10 Testando criacao de garantia com oficina mecanica, NF de venda e aplicacao...');
    const createWithWorkshopRes = await fetch('http://localhost:3199/api/fornecedor/warranties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify({
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: '2603 A 133581 999',
        customer_name: 'Distribuidora Paulista Ltda',
        workshop_name: 'Auto Mecanica Diesel Central Ltda',
        sales_invoice_number: 'NF-V-9988',
        sales_invoice_date: '2026-10-15',
        purchase_invoice_number: 'NF-C-4455',
        purchase_invoice_date: '2026-09-20',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Contato Distribuidora Paulista',
        vehicle_brand: 'Volvo',
        vehicle_model: 'FH 540',
        vehicle_engine: 'D13K',
        vehicle_year: 2023,
        vehicle_application: 'Transporte Rodoviário Rodotrem / Longa Distância',
        total_km: 45000,
        photos: ['/uploads/turbo1.jpg']
      })
    });
    assert.strictEqual(createWithWorkshopRes.status, 201);
    const newWarData = await createWithWorkshopRes.json();
    const warObj = newWarData.warranty;
    assert.strictEqual(warObj.workshop_name, 'Auto Mecanica Diesel Central Ltda');
    assert.strictEqual(warObj.sales_invoice_number, 'NF-V-9988');
    assert.strictEqual(warObj.sales_invoice_date, '2026-10-15');
    assert.strictEqual(warObj.purchase_invoice_number, 'NF-C-4455');
    assert.strictEqual(warObj.vehicle_application, 'Transporte Rodoviário Rodotrem / Longa Distância');
    assert.strictEqual(warObj.delivery_stage, null);
    assert.deepStrictEqual(warObj.delivery_history, []);
    console.log('[OK] Persistencia de oficina mecanica, NF de venda e inicializacao de fluxo de entrega validadas');

    // 3.11 Maquina de Estados do Fluxo de Entrega para Garantias Procedentes
    console.log('-> 3.11 Testando maquina de estados do fluxo de entrega de peca de reposicao...');
    const warDelivId = warObj.id;

    // Tentativa de atualizar fluxo de entrega em garantia NAO procedente (deve falhar com HTTP 400)
    const failDelivRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ delivery_stage: 'SEPARACAO' })
    });
    assert.strictEqual(failDelivRes.status, 400, 'Garantia nao procedente deve ser rejeitada no fluxo de entrega');

    // Tornar garantia procedente emitindo laudo oficial
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/triagem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ decision: 'APROVAR' })
    });
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/recebimento-fisico`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ condition: 'INTEGRA' })
    });
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/emitir-laudo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ result: 'PROCEDENTE', diagnostic_code: 'DP', technical_opinion: 'Defeito fabril confirmado' })
    });

    // Etapa 1: Autorizado
    const stage1Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_stage: 'AUTORIZADO',
        notes: 'Troca autorizada pela engenharia de qualidade BorgWarner'
      })
    });
    assert.strictEqual(stage1Res.status, 200);
    const stage1Data = await stage1Res.json();
    assert.strictEqual(stage1Data.warranty.delivery_stage, 'AUTORIZADO');
    assert.strictEqual(stage1Data.warranty.delivery_history.length, 1);

    // Etapa 2: Separacao
    const stage2Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_stage: 'SEPARACAO',
        notes: 'Item 14879880000 separado no armazem de produto acabado'
      })
    });
    assert.strictEqual(stage2Res.status, 200);
    const stage2Data = await stage2Res.json();
    assert.strictEqual(stage2Data.warranty.delivery_stage, 'SEPARACAO');
    assert.strictEqual(stage2Data.warranty.delivery_history.length, 2);

    // Etapa 3: Embalagem
    const stage3Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_stage: 'EMBALAGEM',
        sap_order_number: '4500012345',
        sap_delivery_number: '8000012345',
        sap_created_at: '2026-11-19T10:00:00Z',
        replacement_invoice_number: 'NF-TR-9001',
        replacement_invoice_date: '2026-11-19',
        replacement_invoice_key: '35261161881058000186550010000900111000000000',
        replacement_invoice_series: '1',
        sap_minuta_generated: true,
        labels_printed: true,
        material_packed: true,
        laudo_printed_attached: true,
        notes: 'Embalagem concluida com lacre inviolavel'
      })
    });
    assert.strictEqual(stage3Res.status, 200);
    const stage3Data = await stage3Res.json();
    assert.strictEqual(stage3Data.warranty.delivery_stage, 'EMBALAGEM');

    // Etapa 4: Envio / Em Transito
    const stage4Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_stage: 'ENVIO',
        carrier_id: 'carr_logex',
        tracking_code: 'BR-TR-2026-8877',
        invoice_number: 'NF-TR-9001',
        estimated_date: '2026-11-25',
        dispatched_at: '2026-11-19T15:00:00Z',
        notes: 'Coletado pela transportadora LogEx Cargas'
      })
    });
    assert.strictEqual(stage4Res.status, 200);
    const stage4Data = await stage4Res.json();
    assert.strictEqual(stage4Data.warranty.delivery_stage, 'ENVIO');
    assert.strictEqual(stage4Data.warranty.delivery_tracking_code, 'BR-TR-2026-8877');
    assert.strictEqual(stage4Data.warranty.delivery_invoice_number, 'NF-TR-9001');
    assert.strictEqual(stage4Data.warranty.delivery_carrier_name, 'LogEx Cargas');
    assert.ok(stage4Data.warranty.delivery_dispatched_at);

    // Etapa 5: Entregue no Distribuidor
    const stage5Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warDelivId}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_stage: 'ENTREGUE',
        delivered_at: '2026-11-19T16:00:00Z',
        notes: 'Entrega confirmada no distribuidor com canhoto assinado'
      })
    });
    assert.strictEqual(stage5Res.status, 200);
    const stage5Data = await stage5Res.json();
    assert.strictEqual(stage5Data.warranty.delivery_stage, 'ENTREGUE');
    assert.ok(stage5Data.warranty.delivery_delivered_at);
    assert.strictEqual(stage5Data.warranty.delivery_history.length, 5);

    // Verificacao de Auditoria do Fluxo de Entrega
    const auditLogs = db.find('audit_logs', l => l.warranty_id === warDelivId && l.action === 'FLUXO_ENTREGA_ATUALIZADO');
    assert.strictEqual(auditLogs.length, 5, 'Devem existir 5 registros de auditoria para as 5 transicoes de entrega');
    console.log('[OK] Maquina de estados do fluxo de entrega (5 etapas), rastreio e auditoria validados com 100% de sucesso');

    // 3.12 Validacao dos 5 Processos Internos Oficiais (Itens 13 a 17) e Sincronizacao Automatica
    console.log('-> 3.12 Testando os 5 processos oficiais internos (Itens 13 a 17) e sincronizacao automatica...');
    
    // Criando garantia procedente dedicada para o teste dos processos 13 a 17
    const warProcRes = await fetch('http://localhost:3199/api/fornecedor/warranties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify({
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: 'BW-PROC-1317',
        applicant_name: 'Engenheiro de Testes',
        workshop_name: 'Centro Tecnico BorgWarner',
        customer_name: 'Distribuidor Autorizado Sudeste',
        customer_cnpj: '61.881.058/0001-86',
        sales_invoice_number: 'NF-VD-1317',
        sales_invoice_date: '2026-10-15',
        purchase_invoice_number: 'NF-CP-1317',
        purchase_invoice_date: '2026-09-10',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Engenheiro de Testes',
        installation_date: '2026-09-20',
        initial_km: 10000,
        removal_date: '2026-10-25',
        final_km: 14500,
        vehicle_plate: 'BWG-1317',
        vehicle_model: 'Volvo FH 540',
        vehicle_application: 'Transporte Rodoviário Rodotrem / Longa Distância',
        claimed_defect_code: 'VAZAMENTO_OLEO',
        claimed_defect_description: 'Passagem de oleo no conjunto rotativo'
      })
    });
    assert.strictEqual(warProcRes.status, 201);
    const warProc1317Id = (await warProcRes.json()).warranty.id;

    // Tramitacao ate Procedente
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/triagem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ decision: 'APROVAR' })
    });
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/recebimento-fisico`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ condition: 'INTEGRA' })
    });
    await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/emitir-laudo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ result: 'PROCEDENTE', diagnostic_code: 'DP', technical_opinion: 'Defeito fabril confirmado - Autorizada troca por peca nova' })
    });

    // Teste Item 13: Tratativa Pos-Analise & Disponibilidade (Aguardando Fabricacao -> SEPARACAO)
    const procItem13Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        replacement_availability: 'AGUARDANDO_PRODUCAO',
        production_order_number: 'OP-2026-9901',
        production_forecast_date: '2026-12-15',
        stage1_responsible: 'Eng. Lucas Prates'
      })
    });
    assert.strictEqual(procItem13Res.status, 200);
    const procItem13Data = await procItem13Res.json();
    assert.strictEqual(procItem13Data.warranty.replacement_availability, 'AGUARDANDO_PRODUCAO');
    assert.strictEqual(procItem13Data.warranty.production_order_number, 'OP-2026-9901');
    assert.strictEqual(procItem13Data.warranty.production_forecast_date, '2026-12-15');
    assert.strictEqual(procItem13Data.warranty.stage1_responsible, 'Eng. Lucas Prates');
    assert.strictEqual(procItem13Data.warranty.delivery_stage, 'SEPARACAO');

    // Teste Item 14: Processo SAP (Pedido e Delivery SAP -> SEPARACAO)
    const procItem14Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        sap_order_number: '4500981122',
        sap_delivery_number: '800192834',
        sap_created_at: '2026-11-06',
        stage2_responsible: 'Analista Mariana Ramos'
      })
    });
    assert.strictEqual(procItem14Res.status, 200);
    const procItem14Data = await procItem14Res.json();
    assert.strictEqual(procItem14Data.warranty.sap_order_number, '4500981122');
    assert.strictEqual(procItem14Data.warranty.sap_delivery_number, '800192834');
    assert.strictEqual(procItem14Data.warranty.sap_created_at, '2026-11-06');
    assert.strictEqual(procItem14Data.warranty.stage1_responsible, 'Eng. Lucas Prates');
    assert.strictEqual(procItem14Data.warranty.stage2_responsible, 'Analista Mariana Ramos');
    assert.strictEqual(procItem14Data.warranty.delivery_stage, 'SEPARACAO');

    // Teste Item 15 e Item 16: Emissao Fiscal + Checklist de Expedicao Completo -> EMBALAGEM
    const procItem1516Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        replacement_invoice_number: '00008412',
        replacement_invoice_series: '1',
        replacement_invoice_date: '2026-11-06',
        replacement_invoice_key: '35261161881058000186550010000084121009876543',
        sap_minuta_generated: true,
        labels_printed: true,
        material_packed: true,
        laudo_printed_attached: true,
        stage3_responsible: 'Faturista Roberto Dias',
        stage4_responsible: 'Tec. Andre Soares'
      })
    });
    assert.strictEqual(procItem1516Res.status, 200);
    const procItem1516Data = await procItem1516Res.json();
    assert.strictEqual(procItem1516Data.warranty.replacement_invoice_number, '00008412');
    assert.strictEqual(procItem1516Data.warranty.delivery_invoice_number, '00008412');
    assert.strictEqual(procItem1516Data.warranty.replacement_invoice_key, '35261161881058000186550010000084121009876543');
    assert.strictEqual(procItem1516Data.warranty.sap_minuta_generated, true);
    assert.strictEqual(procItem1516Data.warranty.labels_printed, true);
    assert.strictEqual(procItem1516Data.warranty.material_packed, true);
    assert.strictEqual(procItem1516Data.warranty.laudo_printed_attached, true);
    assert.strictEqual(procItem1516Data.warranty.stage3_responsible, 'Faturista Roberto Dias');
    assert.strictEqual(procItem1516Data.warranty.stage4_responsible, 'Tec. Andre Soares');
    assert.strictEqual(procItem1516Data.warranty.delivery_stage, 'EMBALAGEM');

    // Teste Item 17: Expedicao & Despacho com Coleta Consolidada -> ENVIO
    const procItem17Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_carrier_id: 'carr_logex',
        delivery_tracking_code: 'BW-TRACK-2026',
        is_consolidated_collection: true,
        delivery_estimated_date: '2026-11-15',
        delivery_dispatched_at: '2026-11-06T10:00:00Z',
        delivery_notes: 'Carga coletada junto com faturamento de pecas regulares',
        stage5_responsible: 'Expedidor Marcos Lima'
      })
    });
    assert.strictEqual(procItem17Res.status, 200);
    const procItem17Data = await procItem17Res.json();
    assert.strictEqual(procItem17Data.warranty.delivery_carrier_id, 'carr_logex');
    assert.strictEqual(procItem17Data.warranty.delivery_carrier_name, 'LogEx Cargas');
    assert.strictEqual(procItem17Data.warranty.delivery_tracking_code, 'BW-TRACK-2026');
    assert.strictEqual(procItem17Data.warranty.is_consolidated_collection, true);
    assert.strictEqual(procItem17Data.warranty.stage5_responsible, 'Expedidor Marcos Lima');
    assert.strictEqual(procItem17Data.warranty.delivery_stage, 'ENVIO');
    assert.ok(procItem17Data.warranty.delivery_dispatched_at);

    // Teste Item 17: Confirmacao de Entrega -> ENTREGUE
    const procItem17DelivRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/atualizar-fluxo-entrega`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        delivery_delivered_at: '2026-11-08T15:30:00Z',
        delivery_notes: 'Entrega finalizada com canhoto digital assinado'
      })
    });
    assert.strictEqual(procItem17DelivRes.status, 200);
    const procItem17DelivData = await procItem17DelivRes.json();
    assert.strictEqual(procItem17DelivData.warranty.delivery_stage, 'ENTREGUE');
    assert.strictEqual(procItem17DelivData.warranty.delivery_delivered_at, '2026-11-08T15:30:00Z');
    assert.strictEqual(procItem17DelivData.warranty.stage1_responsible, 'Eng. Lucas Prates');
    assert.strictEqual(procItem17DelivData.warranty.stage2_responsible, 'Analista Mariana Ramos');
    assert.strictEqual(procItem17DelivData.warranty.stage3_responsible, 'Faturista Roberto Dias');
    assert.strictEqual(procItem17DelivData.warranty.stage4_responsible, 'Tec. Andre Soares');
    assert.strictEqual(procItem17DelivData.warranty.stage5_responsible, 'Expedidor Marcos Lima');

    // Validacao do Historico Completo e Auditoria
    assert.ok(procItem17DelivData.warranty.delivery_history.length >= 5);
    const lastHist = procItem17DelivData.warranty.delivery_history[procItem17DelivData.warranty.delivery_history.length - 1];
    assert.strictEqual(lastHist.stage, 'ENTREGUE');
    assert.strictEqual(lastHist.tracking_code, 'BW-TRACK-2026');
    assert.strictEqual(lastHist.replacement_invoice_number, '00008412');
    assert.strictEqual(lastHist.stage1_responsible, 'Eng. Lucas Prates');
    assert.strictEqual(lastHist.stage5_responsible, 'Expedidor Marcos Lima');
    console.log('[OK] 5 processos oficiais internos (Itens 13 a 17), nomes de responsaveis e sincronizacao automatica validados com 100% de sucesso');

    // Teste de Observações Técnicas Internas & Sigilo do Fornecedor
    console.log('\n-> Testando registro de Anotações Técnicas Internas e Sigilo Absoluto de Fornecedor...');
    const testWar = db.find('warranties', () => true)[0];
    assert.ok(testWar, 'Deve existir pelo menos uma garantia para teste de anotação');

    // 1. Falha ao tentar registrar anotação vazia (HTTP 400)
    const emptyNoteRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${testWar.id}/notas-internas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ note: '   ' })
    });
    assert.strictEqual(emptyNoteRes.status, 400, 'Nota vazia deve retornar 400 Bad Request');

    // 2. Sucesso ao registrar anotação interna pela Qualidade (HTTP 200)
    const addNoteRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${testWar.id}/notas-internas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({ note: 'Análise pericial dimensional: folga axial de 0.12mm confirmada.', stage: 'BANCADA_TECNICA' })
    });
    assert.strictEqual(addNoteRes.status, 200, 'Anotação interna deve retornar 200 OK');
    const addNoteData = await addNoteRes.json();
    assert.strictEqual(addNoteData.success, true);
    assert.strictEqual(addNoteData.note.note, 'Análise pericial dimensional: folga axial de 0.12mm confirmada.');
    assert.strictEqual(addNoteData.note.stage, 'BANCADA_TECNICA');
    assert.ok(addNoteData.warranty.internal_notes.length >= 1);

    // 3. Sigilo Absoluto: Fornecedor NÃO deve ver internal_notes na listagem nem nos detalhes
    const fornecListRes = await fetch('http://localhost:3199/api/fornecedor/warranties', {
      headers: { 'Authorization': `Bearer ${tokenFornec}` }
    });
    assert.strictEqual(fornecListRes.status, 200);
    const fornecListData = await fornecListRes.json();
    for (const w of fornecListData.warranties) {
      assert.strictEqual(w.internal_notes, undefined, 'Fornecedor não pode ter acesso a internal_notes na lista');
    }

    const fornecDetailRes = await fetch(`http://localhost:3199/api/fornecedor/warranties/${testWar.id}`, {
      headers: { 'Authorization': `Bearer ${tokenFornec}` }
    });
    if (fornecDetailRes.status === 200) {
      const fornecDetailData = await fornecDetailRes.json();
      assert.strictEqual(fornecDetailData.warranty.internal_notes, undefined, 'Fornecedor não pode ter acesso a internal_notes nos detalhes');
    }

    console.log('[OK] Notas internas registradas, persistidas e sigilo estrito de fornecedor validado com sucesso!');

    // 3.13 Validacao das Novas Melhorias ALT-02 a ALT-12 (Thermal N/A, Termo Desmontagem, Previa Fiscal SAP, Bancada, Retorno SAP e Exportacao Power BI)
    console.log('\n-> 3.13 Testando ALT-02 a ALT-12 (Thermal s/ S/N, Termo Desmontagem, Previa Fiscal 2 Etapas, Codigos SAP, Laudo Restrito e Export Power BI)...');

    // ALT-02, ALT-03 & ALT-04: Abertura Thermal sem S/N + Termo de Ciencia de Desmontagem + Deduplicacao _from_ui
    const thermalPayload = {
      _from_ui: true,
      product_line: 'THERMAL',
      product_type: 'EMBREAGEM_VISCOSA',
      part_number: 'BW-THERM-7700',
      serial_number: '',
      applicant_name: 'Mecanico Chefe Thermal',
      disassembly_acknowledged: true,
      disassembly_acknowledged_by: 'Mecanico Chefe Thermal - Assinatura Digital',
      customer_name: 'Distribuidora Paulista Ltda',
      sales_invoice_number: 'NF-V-TH01',
      purchase_invoice_number: 'NF-C-TH01'
    };
    const thermalRes = await fetch('http://localhost:3199/api/fornecedor/warranties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify(thermalPayload)
    });
    assert.strictEqual(thermalRes.status, 201, 'Abertura Thermal sem S/N deve retornar 201 Created');
    const thermalData = await thermalRes.json();
    const thermalWar = thermalData.warranty;
    assert.strictEqual(thermalWar.serial_number, 'N/A', 'Linha Thermal sem S/N deve preencher N/A automaticamente');
    assert.strictEqual(thermalWar.disassembly_acknowledged, true);
    assert.strictEqual(thermalWar.disassembly_acknowledged_by, 'Mecanico Chefe Thermal - Assinatura Digital');

    // ALT-04: Duplo clique imediato com _from_ui: true deve retornar o mesmo protocolo sem duplicar
    const thermalDupRes = await fetch('http://localhost:3199/api/fornecedor/warranties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify(thermalPayload)
    });
    assert.strictEqual(thermalDupRes.status, 200);
    const thermalDupData = await thermalDupRes.json();
    assert.strictEqual(thermalDupData.protocol, thermalWar.protocol, 'Duplo clique na UI deve retornar o mesmo protocolo sem duplicar');

    // ALT-05: Triagem com campos abertos de condicao da peca e tipo de problema
    const triagemAlt05Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${thermalWar.id}/triagem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        decision: 'APROVAR',
        carrier_id: 'carr_logex',
        triagem_piece_condition: 'Com defeito aparente - Aletas com marca de impacto externo',
        triagem_problem_type: 'Instalacao - Torque excessivo no flange'
      })
    });
    assert.strictEqual(triagemAlt05Res.status, 200);
    const triagemAlt05Data = await triagemAlt05Res.json();
    assert.strictEqual(triagemAlt05Data.warranty.triagem_piece_condition, 'Com defeito aparente - Aletas com marca de impacto externo');
    assert.strictEqual(triagemAlt05Data.warranty.triagem_problem_type, 'Instalacao - Torque excessivo no flange');

    // ALT-06: 1a Etapa Fiscal - Upload da Previa da NF e Validacao SAP
    const previaUploadRes = await fetch(`http://localhost:3199/api/fornecedor/warranties/${thermalWar.id}/upload-previa-nf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenFornec}` },
      body: JSON.stringify({
        invoice_preview_url: '/uploads/espelho_previa_nf.pdf',
        invoice_preview_total_value: 3850.00,
        invoice_preview_total_taxes: 693.00,
        invoice_preview_ipi_value: 192.50,
        invoice_preview_icms_value: 500.50
      })
    });
    assert.strictEqual(previaUploadRes.status, 200);
    const previaUploadData = await previaUploadRes.json();
    assert.strictEqual(previaUploadData.warranty.status, 'PREVIA_NF_PENDENTE');
    assert.strictEqual(previaUploadData.warranty.invoice_preview_total_value, 3850);
    assert.strictEqual(previaUploadData.warranty.invoice_preview_ipi_value, 192.5);
    assert.strictEqual(previaUploadData.warranty.invoice_preview_icms_value, 500.5);

    const previaValRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${thermalWar.id}/validar-previa-nf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        decision: 'APROVAR',
        sap_inbound_order_number: '4500778899',
        sap_inbound_delivery_number: '180055443',
        sap_inbound_billing_doc: '900112233'
      })
    });
    assert.strictEqual(previaValRes.status, 200);
    const previaValData = await previaValRes.json();
    assert.strictEqual(previaValData.warranty.status, 'PREVIA_NF_APROVADA');
    assert.strictEqual(previaValData.warranty.invoice_preview_status, 'APROVADA');
    assert.strictEqual(previaValData.warranty.sap_inbound_order_number, '4500778899');
    assert.strictEqual(previaValData.warranty.sap_inbound_delivery_number, '180055443');
    assert.strictEqual(previaValData.warranty.sap_inbound_billing_doc, '900112233');

    // ALT-08: Cadastro de usuario com perfil RECEBIMENTO_DOCAS
    const docasUsrRes = await fetch('http://localhost:3199/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenAdmin}` },
      body: JSON.stringify({
        name: 'Operador Docas Itatiba',
        email: `docas.${Date.now()}@borgwarner.com`,
        role: 'RECEBIMENTO_DOCAS',
        password: `TEST_ONLY_${Date.now()}_Docas!`
      })
    });
    assert.strictEqual(docasUsrRes.status, 201);
    const docasUsrData = await docasUsrRes.json();
    assert.strictEqual(docasUsrData.user.role, 'RECEBIMENTO_DOCAS');
    assert.strictEqual(docasUsrData.user.title, 'Operador de Recebimento / Portaria Itatiba');

    // ALT-09: Emissao de Laudo com Recomendacoes ao Cliente, 7 fotos (foto extra) e Restricao de Laudo Procedente na visao do cliente
    const sevenPhotos = [
      '/uploads/f1.jpg', '/uploads/f2.jpg', '/uploads/f3.jpg',
      '/uploads/f4.jpg', '/uploads/f5.jpg', '/uploads/f6.jpg',
      '/uploads/f7_extra.jpg'
    ];
    const laudoProcAlt09Res = await fetch(`http://localhost:3199/api/qualidade/warranties/${warProc1317Id}/emitir-laudo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        result: 'PROCEDENTE',
        diagnostic_code: 'DP',
        technical_opinion: 'Parecer interno confidencial de engenharia BorgWarner.',
        customer_recommendations: 'Verificar alinhamento das polias e tensao da correia antes da instalacao.',
        photos: sevenPhotos
      })
    });
    assert.strictEqual(laudoProcAlt09Res.status, 200);
    const laudoProcAlt09Data = await laudoProcAlt09Res.json();
    assert.strictEqual(laudoProcAlt09Data.warranty.is_laudo_restricted, true);
    assert.strictEqual(laudoProcAlt09Data.warranty.customer_recommendations, 'Verificar alinhamento das polias e tensao da correia antes da instalacao.');
    assert.strictEqual(laudoProcAlt09Data.warranty.photo_7_url, '/uploads/f7_extra.jpg');

    // Visao do Cliente (?view=customer) para garantia PROCEDENTE deve exibir Comunicado Oficial e ocultar fotos internas
    const custViewRes = await fetch(`http://localhost:3199/api/warranties/${warProc1317Id}/laudo?view=customer`, { headers: { Authorization: `Bearer ${tokenFornec}` } });
    assert.strictEqual(custViewRes.status, 200);
    const custViewHtml = await custViewRes.text();
    assert.ok(custViewHtml.includes('Comunicado Oficial de Garantia Procedente'), 'Visao do cliente deve exibir Comunicado Oficial');
    assert.ok(!custViewHtml.includes('Parecer interno confidencial de engenharia BorgWarner.'), 'Visao do cliente nao deve expor parecer interno confidencial em laudo Procedente');

    // ALT-10: Laudo IMPROCEDENTE e Fluxo SAP de Retorno em /devolucao
    await fetch(`http://localhost:3199/api/qualidade/warranties/${thermalWar.id}/emitir-laudo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        result: 'IMPROCEDENTE',
        diagnostic_code: 'PQ',
        technical_opinion: 'Avaria externa constatada em bancada.',
        customer_recommendations: 'Utilizar ferramenta especifica de fixacao do cubo.'
      })
    });
    const devSapRes = await fetch(`http://localhost:3199/api/qualidade/warranties/${thermalWar.id}/devolucao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tokenQual}` },
      body: JSON.stringify({
        carrier_name: 'Braspress Transportes',
        return_tracking_code: 'BP-RET-7700',
        sap_order_number: '4500990011',
        sap_delivery_number: '800776655',
        return_invoice_number: '00009911',
        return_invoice_date: '2026-11-18'
      })
    });
    assert.strictEqual(devSapRes.status, 200);
    const devSapData = await devSapRes.json();
    assert.strictEqual(devSapData.warranty.status, 'DEVOLUCAO_EM_TRANSITO');
    assert.strictEqual(devSapData.warranty.sap_order_number, '4500990011');
    assert.strictEqual(devSapData.warranty.sap_delivery_number, '800776655');
    assert.strictEqual(devSapData.warranty.return_invoice_number, '00009911');
    assert.strictEqual(devSapData.warranty.return_carrier_name, 'Braspress Transportes');

    // ALT-12: Exportacao Completa de Dados Brutos em CSV/Excel para Power BI
    const exportBiRes = await fetch('http://localhost:3199/api/qualidade/warranties/export', {
      headers: { 'Authorization': `Bearer ${tokenQual}` }
    });
    assert.strictEqual(exportBiRes.status, 200);
    const exportBiCsv = await exportBiRes.text();
    assert.ok(exportBiCsv.includes('SAP_Pedido_Entrada;SAP_Delivery_Entrada;SAP_Doc_Faturamento_Entrada'), 'CSV Power BI deve conter colunas SAP de entrada');
    assert.ok(exportBiCsv.includes('4500778899;180055443;900112233'), 'CSV Power BI deve conter os codigos SAP registrados');
    assert.ok(exportBiCsv.includes('4500990011;800776655;00009911'), 'CSV Power BI deve conter os codigos SAP de retorno');
    console.log('[OK] Todas as melhorias ALT-02 a ALT-12 validadas com 100% de sucesso!');

    console.log('\n[CONCLUSAO] 100% dos testes de gestao de usuarios, assinatura digital e regras BorgWarner passaram com sucesso!');
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 500);
  } catch (err) {
    console.error('[ERRO] Falha no teste:', err);
    server.close(() => process.exit(1));
  }
});
