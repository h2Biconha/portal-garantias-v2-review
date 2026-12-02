process.env.NODE_ENV = 'test';
process.env.SKIP_SUPABASE_SYNC = 'true';

const { default: assert } = await import('node:assert');
const { default: http } = await import('node:http');
const { app } = await import('./server.js');
const { runSeed } = await import('./db/seed.js');
const { db } = await import('./db/database.js');
const { validateFiscalInvoice } = await import('./services/fiscalValidator.js');
const { calculateSla } = await import('./services/slaCalculator.js');
const { generateLaudoHtml, isVideoUrl, VIDEO_POSTER_SVG } = await import('./services/laudoGenerator.js');

let server;
let port = 3099;
let baseUrl = `http://localhost:${port}`;

async function request(path, options = {}) {
  const url = `${baseUrl}${path}`;
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const res = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

async function runTests() {
  console.log('🧪 Iniciando Bateria de Testes Automatizados da API BorgWarner...');
  
  // Garante seed atualizado
  runSeed(false);

  // Inicia servidor de testes
  server = app.listen(port);
  console.log(`📡 Servidor de testes ativo em ${baseUrl}`);

  try {
    // 1. TESTE DE SAÚDE E ESCALA
    console.log('\n--- 1. Healthcheck e Base de 2.000 Fornecedores ---');
    const health = await request('/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.data.status, 'online');
    assert.strictEqual(health.data.suppliersCount, 2000, 'Deve conter exatamente 2.000 fornecedores na base');
    console.log(`✅ Base validada com ${health.data.suppliersCount} fornecedores cadastrados!`);

    // 2. TESTE DE AUTENTICAÇÃO E PERFIS (RBAC)
    console.log('\n--- 2. Autenticação JWT e Perfis (RBAC) ---');
    // Login Analista Qualidade
    const loginAnalista = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'rafael.nunes@borgwarner.com', password: '123456' }
    });
    assert.strictEqual(loginAnalista.status, 200);
    assert.ok(loginAnalista.data.token);
    assert.strictEqual(loginAnalista.data.user.role, 'ANALISTA_QUALIDADE');
    const tokenAnalista = loginAnalista.data.token;
    console.log('✅ Login Analista de Qualidade verificado com sucesso');

    // Login Fornecedor SP
    const loginSupSp = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'contato@distribuidorapaulista.com.br', password: '123456' }
    });
    assert.strictEqual(loginSupSp.status, 200);
    const tokenSupSp = loginSupSp.data.token;
    console.log('✅ Login Fornecedor SP verificado com sucesso');

    // Login Fornecedor PR
    const loginSupPr = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'garantias@cbdautomotiva.com.br', password: '123456' }
    });
    assert.strictEqual(loginSupPr.status, 200);
    const tokenSupPr = loginSupPr.data.token;
    console.log('✅ Login Fornecedor PR verificado com sucesso');

    // Login Transportadora
    const loginCarrier = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'operacoes@logex.com.br', password: '123456' }
    });
    assert.strictEqual(loginCarrier.status, 200);
    const tokenCarrier = loginCarrier.data.token;
    console.log('✅ Login Transportadora verificado com sucesso');

    // Teste de RBAC: Fornecedor não pode emitir laudo técnico
    const rbacTest = await request('/api/qualidade/warranties/war_laudo_real/emitir-laudo', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSupSp}` },
      body: { result: 'PROCEDENTE' }
    });
    assert.strictEqual(rbacTest.status, 403, 'Fornecedor deve receber 403 ao tentar rota de qualidade');
    console.log('✅ Barreira RBAC validada: Fornecedor bloqueado em rota de qualidade');

    // 3. TESTE DE VALIDAÇÃO FISCAL ESTREITA
    console.log('\n--- 3. Validações Fiscais Estritas ---');
    
    // Caso 3.1: Fornecedor de SP emitindo com CFOP 5949 correto
    const valSpOk = validateFiscalInvoice({
      supplierState: 'SP',
      invoiceRecipientCnpj: '61.881.058/0001-86',
      cfop: '5949',
      itemsCount: 1,
      purchaseInvoiceNumber: '99881',
      purchaseInvoiceDate: '2026-05-10',
      productType: 'TURBO_NOVO'
    });
    assert.strictEqual(valSpOk.valid, true);
    console.log('✅ CFOP 5949 para São Paulo aprovado');

    // Caso 3.2: Fornecedor de SP tentando emitir com CFOP 6949 (erro)
    const valSpWrong = validateFiscalInvoice({
      supplierState: 'SP',
      invoiceRecipientCnpj: '61.881.058/0001-86',
      cfop: '6949',
      itemsCount: 1,
      purchaseInvoiceNumber: '99881',
      purchaseInvoiceDate: '2026-05-10',
      productType: 'TURBO_NOVO'
    });
    assert.strictEqual(valSpWrong.valid, false);
    assert.ok(valSpWrong.errors[0].includes('CFOP incorreto para distribuidor de SP'));
    console.log('✅ Rejeição de CFOP 6949 emitido indevidamente em SP');

    // Caso 3.3: Fornecedor do Paraná emitindo com CFOP 6949 correto
    const valPrOk = validateFiscalInvoice({
      supplierState: 'PR',
      invoiceRecipientCnpj: '61.881.058/0001-86',
      cfop: '6949',
      itemsCount: 1,
      purchaseInvoiceNumber: '44120',
      purchaseInvoiceDate: '2026-05-10',
      productType: 'TURBO_NOVO'
    });
    assert.strictEqual(valPrOk.valid, true);
    console.log('✅ CFOP 6949 para distribuidor interestadual aprovado');

    // Caso 3.4: Rejeição de NF com mais de 1 item (Volume unitário)
    const valMultiItems = validateFiscalInvoice({
      supplierState: 'PR',
      invoiceRecipientCnpj: '61.881.058/0001-86',
      cfop: '6949',
      itemsCount: 2, // PROIBIDO
      purchaseInvoiceNumber: '44120',
      purchaseInvoiceDate: '2026-05-10',
      productType: 'TURBO_NOVO'
    });
    assert.strictEqual(valMultiItems.valid, false);
    assert.ok(valMultiItems.errors.some(e => e.includes('apenas 1 item')));
    console.log('✅ Rejeição estrita de NF com múltiplos itens (> 1 item)');

    // Caso 3.5: Rejeição de CNPJ de destino que não seja BorgWarner Itatiba
    const valWrongCnpj = validateFiscalInvoice({
      supplierState: 'SP',
      invoiceRecipientCnpj: '11.111.111/0001-11',
      cfop: '5949',
      itemsCount: 1,
      purchaseInvoiceNumber: '99881',
      purchaseInvoiceDate: '2026-05-10',
      productType: 'TURBO_NOVO'
    });
    assert.strictEqual(valWrongCnpj.valid, false);
    assert.ok(valWrongCnpj.errors.some(e => e.includes('Destinatário inválido')));
    console.log('✅ Rejeição de CNPJ diferente da BorgWarner Itatiba (61.881.058/0001-86)');

    // 4. TESTE DO MOTOR DE SLA DE 30 DIAS
    console.log('\n--- 4. Cálculo do SLA de 30 Dias (Fábrica Itatiba) ---');
    // Peça recebida hoje
    const slaHoje = calculateSla(new Date().toISOString());
    assert.strictEqual(slaHoje.active, true);
    assert.strictEqual(slaHoje.daysRemaining, 30);
    assert.strictEqual(slaHoje.status, 'OK');
    console.log(`✅ SLA para recebimento hoje: ${slaHoje.daysRemaining} dias restantes (Status: ${slaHoje.status})`);

    // Peça recebida há 26 dias (Restam 4 dias -> CRÍTICO)
    const datePast26 = new Date(Date.now() - 26 * 24 * 60 * 60 * 1000).toISOString();
    const slaCritico = calculateSla(datePast26);
    assert.strictEqual(slaCritico.status, 'CRITICO');
    assert.strictEqual(slaCritico.daysRemaining, 4);
    console.log(`✅ SLA Crítico verificado: ${slaCritico.daysRemaining} dias restantes (Status: ${slaCritico.status})`);

    // Peça recebida há 35 dias (Restam -5 dias -> ESTOURADO)
    const datePast35 = new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString();
    const slaEstourado = calculateSla(datePast35);
    assert.strictEqual(slaEstourado.status, 'ESTOURADO');
    assert.strictEqual(slaEstourado.isOverdue, true);
    console.log(`✅ SLA Estourado verificado: ${slaEstourado.daysRemaining} dias (Status: ${slaEstourado.status})`);

    // 5. TESTE DE FLUXO COMPLETO VIA ENDPOINTS HTTP
    console.log('\n--- 5. Fluxo de Ponta a Ponta Via API REST ---');
    
    // Passo 5.1: Fornecedor cria nova solicitação com os 17 campos veiculares
    const createRes = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSupSp}` },
      body: {
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: 'SN-TESTE-9999',
        applicant_name: 'Engenheiro Teste',
        customer_name: 'Frotista Rápido Brasil Ltda.',
        customer_cnpj: '44.555.666/0001-77',
        sales_invoice_number: 'NFV-8822',
        sales_invoice_date: '2026-05-01',
        purchase_invoice_number: 'NFC-1100',
        purchase_invoice_date: '2026-04-15',
        installation_date: '2026-05-05',
        initial_km: 120000,
        removal_date: '2026-10-20',
        final_km: 145000,
        vehicle_brand: 'Mercedes-Benz',
        vehicle_model: 'Actros 2651',
        vehicle_application: 'Transporte Rodoviário',
        vehicle_engine: 'OM 460 LA',
        vehicle_year: 2022,
        claimed_defect_code: 'FA',
        claimed_defect_description: 'Excesso de folga axial',
        claimed_notes: 'Ruído metálico intenso',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Engenheiro Teste'
      }
    });
    assert.strictEqual(createRes.status, 201);
    const createdId = createRes.data.warranty.id;
    const protocol = createRes.data.protocol;
    console.log(`✅ Solicitação criada com sucesso! Protocolo: ${protocol}`);

    // Passo 5.2: Qualidade faz a triagem preliminar antes da etapa fiscal
    const triagemRes = await request(`/api/qualidade/warranties/${createdId}/triagem`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAnalista}` },
      body: {
        decision: 'APROVAR',
        priority: 'NORMAL',
        piece_condition: 'SEM_AVARIAS_VISUAIS',
        problem_type: 'INDERTEMINADO',
        technical_notes: 'Triagem visual preliminar aprovada.'
      }
    });
    assert.strictEqual(triagemRes.status, 200);
    assert.strictEqual(triagemRes.data.warranty.status, 'TRIAGEM_APROVADA');
    console.log('✅ Triagem preliminar aprovada');

    // Passo 5.3: Distribuidor envia a prévia da NF e Qualidade aprova
    const previaRes = await request(`/api/fornecedor/warranties/${createdId}/upload-previa-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSupSp}` },
      body: {
        invoice_preview_url: '/uploads/previa-nf-teste.pdf',
        invoice_preview_total_value: 5200,
        invoice_preview_total_taxes: 936,
        invoice_preview_ipi_value: 0,
        invoice_preview_icms_value: 936,
        notes: 'Prévia para homologação'
      }
    });
    assert.strictEqual(previaRes.status, 200);
    assert.strictEqual(previaRes.data.warranty.status, 'PREVIA_NF_PENDENTE');
    const previaApprovalRes = await request(`/api/qualidade/warranties/${createdId}/validar-previa-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAnalista}` },
      body: { decision: 'APROVAR', notes: 'Prévia aprovada no SAP.' }
    });
    assert.strictEqual(previaApprovalRes.status, 200);
    assert.strictEqual(previaApprovalRes.data.warranty.status, 'PREVIA_NF_APROVADA');
    console.log('✅ Prévia da NF aprovada');

    // Passo 5.4: Fornecedor anexa NF de Remessa com CFOP 5949
    const nfRes = await request(`/api/fornecedor/warranties/${createdId}/upload-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSupSp}` },
      body: {
        warranty_invoice_number: '55441',
        warranty_invoice_date: '2026-10-22',
        warranty_invoice_cfop: '5949', // SP
        warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
        warranty_invoice_items_count: 1,
        warranty_invoice_unit_price: 5200.00,
        warranty_invoice_key: '35261161881058000186550010000554411000000000',
        warranty_invoice_url: '/uploads/nf-oficial-teste.pdf',
        warranty_invoice_xml_url: '/uploads/nf-oficial-teste.xml'
      }
    });
    assert.strictEqual(nfRes.status, 200);
    assert.strictEqual(nfRes.data.warranty.status, 'NF_PENDENTE');
    const fiscalApprovalRes = await request(`/api/qualidade/warranties/${createdId}/validar-fiscal`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAnalista}` },
      body: { decision: 'APROVAR', notes: 'NF oficial aprovada na auditoria.' }
    });
    assert.strictEqual(fiscalApprovalRes.status, 200);
    assert.strictEqual(fiscalApprovalRes.data.warranty.status, 'NF_APROVADA');
    console.log('✅ NF de Remessa anexada e aprovada na auditoria fiscal');

    // Passo 5.5: Transportadora agenda coleta
    const agendarRes = await request(`/api/transportadora/shipments/${createdId}/agendar`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { scheduled_date: '2026-10-24T10:00:00Z' }
    });
    assert.strictEqual(agendarRes.status, 200);
    console.log('✅ Coleta agendada pela transportadora');

    // Passo 5.6: Transportadora confirma coleta (entra EM_TRANSITO)
    const coletaRes = await request(`/api/transportadora/shipments/${createdId}/confirmar-coleta`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { tracking_code: 'LOGEX-9999-BR', receipt_url: '/canhoto.pdf' }
    });
    assert.strictEqual(coletaRes.status, 200);
    assert.strictEqual(coletaRes.data.warranty.status, 'EM_TRANSITO');
    console.log('✅ Carga coletada e em trânsito com rastreio');

    // Passo 5.7: Transportadora confirma entrega física nas docas de Itatiba
    const entregaRes = await request(`/api/transportadora/shipments/${createdId}/confirmar-entrega`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { receipt_url: '/canhoto_docas.pdf' }
    });
    assert.strictEqual(entregaRes.status, 200);
    assert.strictEqual(entregaRes.data.warranty.status, 'ENTREGUE_ITATIBA');
    console.log('✅ Carga entregue nas docas de Itatiba');

    // Passo 5.8: Qualidade da BorgWarner realiza o Recebimento Físico (Dispara SLA 30 dias)
    const recFisicoRes = await request(`/api/qualidade/warranties/${createdId}/recebimento-fisico`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAnalista}` },
      body: {
        physical_receipt_date: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        package_condition: 'INTEGRA',
        piece_condition: 'INTEGRA',
        received_quantity: 1,
        sap_inbound_order_number: '4500009999',
        sap_inbound_delivery_number: '8000009999',
        sap_inbound_billing_doc: '5100009999'
      }
    });
    assert.strictEqual(recFisicoRes.status, 200);
    assert.strictEqual(recFisicoRes.data.warranty.status, 'RECEBIDO_FISICAMENTE');
    assert.strictEqual(recFisicoRes.data.sla.daysRemaining, 30);
    console.log('✅ Recebimento físico efetuado em Itatiba. Relógio de 30 dias disparado!');

    // Passo 5.9: Bancada de Análise Técnica com 6 Fotos e Laudo PIG 10.02.05-02-01
    const bancadaRes = await request(`/api/qualidade/warranties/${createdId}/bancada-analise`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAnalista}` },
      body: {
        diagnostic_code: 'PQ',
        diagnostic_description: 'Marcas de superaquecimento e desgaste dos componentes',
        technical_opinion: 'Conjunto eixo rotor com coloração azulada por superaquecimento compatível com hot shutdown.',
        additional_comments: 'Silicone identificado no flange de retorno de óleo.',
        photos: [
          { url: '/photos/p1.jpg', caption: '6.1 - Turboalimentador' },
          { url: '/photos/p2.jpg', caption: '6.2 - Plaqueta P/N e S/N' },
          { url: '/photos/p3.jpg', caption: '6.3 - Mancal estampado no eixo' },
          { url: '/photos/p4.jpg', caption: '6.4 - Marcas de superaquecimento' },
          { url: '/photos/p5.jpg', caption: '6.5 - Silicone no retorno de óleo' },
          { url: '/photos/p6.jpg', caption: '6.6 - Excesso de sujeira na admissão' }
        ]
      }
    });
    assert.strictEqual(bancadaRes.status, 200);
    console.log('✅ Dados de bancada e 6 fotos técnicas registrados');

    // Passo 5.10: Emissão do Laudo Técnico como IMPROCEDENTE
    const laudoRes = await request(`/api/qualidade/warranties/${createdId}/emitir-laudo`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenAnalista}` },
      body: { result: 'IMPROCEDENTE' }
    });
    assert.strictEqual(laudoRes.status, 200);
    assert.strictEqual(laudoRes.data.warranty.warranty_result, 'IMPROCEDENTE');
    assert.strictEqual(laudoRes.data.warranty.status, 'LAUDO_EMITIDO_IMPROCEDENTE');
    console.log('✅ Laudo técnico oficial emitido como IMPROCEDENTE');

    // Passo 5.9: Download/Visualização do Laudo Oficial Form PIG 10.02.05-02-01
    const laudoView = await request(`/api/warranties/${createdId}/laudo?format=json`, {
      headers: { Authorization: `Bearer ${tokenAnalista}` }
    });
    assert.strictEqual(laudoView.status, 200);
    assert.ok(laudoView.data.html.includes('Laudo de Análise de Garantia'));
    assert.ok(laudoView.data.html.includes('Form PIG 10.02.05-02-01'));
    assert.ok(laudoView.data.html.includes('IMPROCEDENTE'));
    assert.ok(laudoView.data.html.includes('6.1 - Turboalimentador'));
    console.log('✅ Laudo vetorial HTML Form PIG 10.02.05-02-01 validado na íntegra!');

    // Passo 5.10: Dashboard de KPIs de Qualidade
    const kpis = await request('/api/qualidade/kpis', {
      headers: { Authorization: `Bearer ${tokenAnalista}` }
    });
    assert.strictEqual(kpis.status, 200);
    assert.ok(kpis.data.totalGarantias >= 1);
    assert.ok(kpis.data.defectPareto.length > 0);
    console.log(`✅ KPIs calculados com sucesso: ${kpis.data.totalGarantias} garantias no total.`);

    // 6. EVIDÊNCIAS EM VÍDEO E MINIATURAS FORM PIG
    console.log('\n--- 6. Evidências em Vídeo e Miniaturas Form PIG ---');
    assert.strictEqual(isVideoUrl('test.mp4'), true);
    assert.strictEqual(isVideoUrl('video.webm'), true);
    assert.strictEqual(isVideoUrl('clip.mov'), true);
    assert.strictEqual(isVideoUrl('sample.m4v'), true);
    assert.strictEqual(isVideoUrl('movie.avi'), true);
    assert.strictEqual(isVideoUrl('https://storage.borgwarner.com/falha.MP4?v=1'), true);
    assert.strictEqual(isVideoUrl('foto.jpg'), false);
    assert.strictEqual(isVideoUrl('foto.png'), false);
    assert.strictEqual(isVideoUrl(null), false);
    console.log('[OK] Helper isVideoUrl validado com sucesso para extensoes suportadas');

    // Teste de criacao de garantia com video_url e video_thumbnail_url
    const createVideoRes = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSupSp}` },
      body: {
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880001',
        serial_number: 'SN-VIDEO-001',
        applicant_name: 'Engenheiro Video',
        customer_name: 'Distribuidor Video SP',
        customer_cnpj: '11.222.333/0001-44',
        sales_invoice_number: 'NFV-9001',
        purchase_invoice_number: 'NFC-9002',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Engenheiro Video',
        video_url: 'https://storage.borgwarner.com/videos/evidencia_video_1.mp4',
        video_thumbnail_url: 'https://storage.borgwarner.com/thumbs/thumb_video_1.jpg',
        photos: ['https://storage.borgwarner.com/thumbs/thumb_video_1.jpg']
      }
    });
    assert.strictEqual(createVideoRes.status, 201);
    assert.strictEqual(createVideoRes.data.warranty.video_url, 'https://storage.borgwarner.com/videos/evidencia_video_1.mp4');
    assert.strictEqual(createVideoRes.data.warranty.video_thumbnail_url, 'https://storage.borgwarner.com/thumbs/thumb_video_1.jpg');
    console.log('[OK] Garantia criada com video_url e video_thumbnail_url persistidos');

    // Teste de atualizacao via PUT /api/fornecedor/warranties/:id
    const updateVideoRes = await request(`/api/fornecedor/warranties/${createVideoRes.data.warranty.id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${tokenSupSp}` },
      body: {
        video_thumbnail_url: 'https://storage.borgwarner.com/thumbs/thumb_updated.jpg'
      }
    });
    assert.strictEqual(updateVideoRes.status, 200);
    assert.strictEqual(updateVideoRes.data.warranty.video_thumbnail_url, 'https://storage.borgwarner.com/thumbs/thumb_updated.jpg');
    console.log('[OK] PUT /api/fornecedor/warranties/:id atualizou video_thumbnail_url');

    // Teste de renderizacao de Laudo HTML com evidencias em video
    const fakeSupplier = { company_name: 'Distribuidor Paulista Teste', city: 'São Paulo', state: 'SP' };
    const htmlWithVideo = generateLaudoHtml({
      protocol: 'BW-2026-TEST',
      product_line: 'TURBOS',
      customer_name: 'Cliente Teste',
      video_url: 'https://storage.borgwarner.com/videos/evidencia.mp4',
      video_thumbnail_url: 'https://storage.borgwarner.com/thumbs/thumb.jpg',
      photos: ['https://storage.borgwarner.com/thumbs/thumb.jpg']
    }, fakeSupplier);

    assert.ok(htmlWithVideo.includes('Assistir Vídeo'), 'HTML deve conter o botao Assistir Vídeo');
    assert.ok(htmlWithVideo.includes('[Vídeo Anexado]'), 'HTML deve conter legenda [Vídeo Anexado]');
    assert.ok(htmlWithVideo.includes('href="https://storage.borgwarner.com/videos/evidencia.mp4"'), 'HTML deve linkar para o video');
    assert.ok(htmlWithVideo.includes('src="https://storage.borgwarner.com/thumbs/thumb.jpg"'), 'HTML deve renderizar miniatura como imagem');
    console.log('[OK] Laudo HTML com miniatura e link de video validado com sucesso');

    // Teste de fallback quando nao ha thumbnail (deve usar VIDEO_POSTER_SVG)
    const htmlWithPosterFallback = generateLaudoHtml({
      protocol: 'BW-2026-FALLBACK',
      product_line: 'TURBOS',
      customer_name: 'Cliente Teste',
      video_url: 'https://storage.borgwarner.com/videos/sem_thumb.mp4',
      video_thumbnail_url: null,
      photos: ['https://storage.borgwarner.com/videos/sem_thumb.mp4']
    }, fakeSupplier);
    assert.ok(htmlWithPosterFallback.includes('data:image/svg+xml'), 'Deve usar VIDEO_POSTER_SVG como fallback de miniatura');
    assert.ok(htmlWithPosterFallback.includes('Assistir Vídeo'));
    console.log('[OK] Fallback VIDEO_POSTER_SVG validado quando nao ha miniatura');

    console.log('\n🎉 TODOS OS TESTES PASSARAM COM 100% DE SUCESSO!\n');
  } finally {
    server.close();
  }
}

runTests().then(() => {
  if (server) server.close();
  process.exit(0);
}).catch(err => {
  console.error('❌ Falha na execução dos testes:', err);
  if (server) server.close();
  process.exit(1);
});
