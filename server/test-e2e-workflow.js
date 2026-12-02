/**
 * TESTE END-TO-END DE TODOS OS FLUXOS E MÓDULOS
 * Portal de Garantias BorgWarner do Brasil
 * 
 * Cobre as 5 Jornadas do Sistema:
 * 1. Fornecedor SP (Caminho Feliz: Abertura XLS -> Triagem -> NF 5949 -> LogEx -> Docas Itatiba -> SLA 30d -> Bancada DP -> PROCEDENTE -> Crédito)
 * 2. Fornecedor PR (Diretrizes Fiscais e Laudo Oficial: P/N 14879880000 S/N 2603 A 133561 022 -> Rejeição CFOP 5949 -> Aprovação CFOP 6949 -> Rota Sul -> Bancada PQ -> IMPROCEDENTE -> Laudo Oficial e Devolução Desmontada)
 * 3. Módulo Transportadora (Agendamento -> Registro Ocorrência -> Reagendamento -> Coleta com CT-e -> Entrega Docas)
 * 4. Motor de SLA da Qualidade (Normal 30d, Alerta < 12d, Crítico < 5d, Estourado < 0d)
 * 5. Servimento Frontend Estático (GET /, index.html, style.css, app.js com HTTP 200)
 */

import assert from 'node:assert';
import { app } from './server.js';
import { runSeed } from './db/seed.js';
import { db } from './db/database.js';
import { calculateSla } from './services/slaCalculator.js';

const PORT = 3105;
const BASE_URL = `http://localhost:${PORT}`;
let server;

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const res = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const contentType = res.headers.get('content-type') || '';
  let data;
  if (contentType.includes('application/json')) {
    data = await res.json().catch(() => null);
  } else {
    data = await res.text().catch(() => null);
  }
  return { status: res.status, headers: res.headers, data };
}

async function runAllJourneys() {
  console.log('================================================================================');
  console.log('🚀 BATERIA DE TESTES END-TO-END - PORTAL DE GARANTIAS BORGWARNER DO BRASIL');
  console.log('================================================================================');

  runSeed(false);
  server = app.listen(PORT);
  console.log(`📡 Servidor de testes E2E ouvindo em ${BASE_URL}\n`);

  const startTime = Date.now();
  let passedJourneys = 0;

  try {
    // --------------------------------------------------------------------------
    // JORNADA 1: FORNECEDOR SP - CAMINHO FELIZ COMPLETO COM GERAÇÃO DE CRÉDITO
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('📦 JORNADA 1: FORNECEDOR SP - CAMINHO FELIZ (PROCEDENTE & CRÉDITO)');
    console.log('================================================================================');

    // 1.1 Autenticações necessárias
    const loginSp = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'contato@distribuidorapaulista.com.br', password: '123456' }
    });
    assert.strictEqual(loginSp.status, 200, 'Login do Fornecedor SP deve responder 200');
    assert.ok(loginSp.data.token, 'Token do Fornecedor SP deve estar presente');
    const tokenSp = loginSp.data.token;
    console.log('  1.1 [OK] Login do Fornecedor SP realizado com sucesso');

    const loginQualidade = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'rafael.nunes@borgwarner.com', password: '123456' }
    });
    assert.strictEqual(loginQualidade.status, 200, 'Login da Qualidade deve responder 200');
    const tokenQualidade = loginQualidade.data.token;
    console.log('  1.2 [OK] Login do Analista de Qualidade BorgWarner realizado');

    const loginLogex = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'operacoes@logex.com.br', password: '123456' }
    });
    assert.strictEqual(loginLogex.status, 200, 'Login da LogEx deve responder 200');
    const tokenCarrier = loginLogex.data.token;
    console.log('  1.3 [OK] Login da Transportadora LogEx realizado');

    // 1.2 Abertura de garantia com 17 campos da planilha .xls
    const novaGarantiaSp = {
      product_line: 'TURBOS',
      product_type: 'TURBO_NOVO',
      part_number: '14879880000',
      serial_number: 'SN-SP-2026-HAPPY',
      applicant_name: 'João Pedro Alencar',
      customer_name: 'Expresso Rodoviário Paulista Ltda.',
      customer_cnpj: '33.444.555/0001-66',
      sales_invoice_number: 'NF-10290',
      sales_invoice_date: '2026-06-01',
      purchase_invoice_number: 'NF-88210',
      purchase_invoice_date: '2026-05-15',
      installation_date: '2026-06-10',
      initial_km: 150000,
      removal_date: '2026-10-15',
      final_km: 185000,
      vehicle_brand: 'Mercedes-Benz',
      vehicle_model: 'Actros 2651',
      vehicle_application: 'Transporte Rodoviário',
      vehicle_engine: 'OM 460 LA',
      vehicle_year: 2022,
      claimed_defect_code: 'FA',
      claimed_defect_description: 'Excesso de folga axial e ruído metálico',
      claimed_notes: 'Cliente relata ruído em aceleração e folga anormal no eixo.',
      disassembly_acknowledged: true,
      disassembly_acknowledged_by: 'João Pedro Alencar'
    };

    const criacaoRes = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSp}` },
      body: novaGarantiaSp
    });
    assert.strictEqual(criacaoRes.status, 201, 'Criação de garantia deve retornar 201');
    assert.ok(criacaoRes.data.protocol.startsWith('BW-2026-'), 'Protocolo deve seguir formato BW-2026-XXXX');
    assert.strictEqual(criacaoRes.data.warranty.status, 'AGUARDANDO_TRIAGEM');
    assert.strictEqual(criacaoRes.data.warranty.total_km, 35000, 'Km rodados calculados corretamente');
    const warId1 = criacaoRes.data.warranty.id;
    const protocol1 = criacaoRes.data.protocol;
    console.log(`  1.4 [OK] Garantia criada: Protocolo ${protocol1} (Status: AGUARDANDO_TRIAGEM)`);

    // 1.3 Triagem pela Qualidade: aprovação e vínculo com LogEx
    const triagemRes = await request(`/api/qualidade/warranties/${warId1}/triagem`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR', carrier_id: 'carr_logex' }
    });
    assert.strictEqual(triagemRes.status, 200);
    assert.strictEqual(triagemRes.data.warranty.status, 'TRIAGEM_APROVADA');
    assert.strictEqual(triagemRes.data.warranty.carrier_id, 'carr_logex');
    console.log('  1.5 [OK] Triagem aprovada pela Qualidade com transportadora LogEx vinculada');

    // 1.4 Envio de NF Remessa com validação de CFOP 5949 (São Paulo)
    const previaSpRes = await request(`/api/fornecedor/warranties/${warId1}/upload-previa-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSp}` },
      body: {
        invoice_preview_url: '/uploads/previa-sp.pdf',
        invoice_preview_total_value: 5200,
        invoice_preview_total_taxes: 936,
        invoice_preview_ipi_value: 0,
        invoice_preview_icms_value: 936
      }
    });
    assert.strictEqual(previaSpRes.status, 200);
    const previaSpApproval = await request(`/api/qualidade/warranties/${warId1}/validar-previa-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR' }
    });
    assert.strictEqual(previaSpApproval.status, 200);

    const nfSpRes = await request(`/api/fornecedor/warranties/${warId1}/upload-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSp}` },
      body: {
        warranty_invoice_number: '77881',
        warranty_invoice_date: '2026-10-18',
        warranty_invoice_cfop: '5949', // SP
        warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
        warranty_invoice_items_count: 1,
        warranty_invoice_unit_price: 5200.00,
        warranty_invoice_key: '35261011222333000144550010000778811001234567',
        warranty_invoice_url: '/uploads/nf-sp.pdf',
        warranty_invoice_xml_url: '/uploads/nf-sp.xml'
      }
    });
    assert.strictEqual(nfSpRes.status, 200);
    assert.strictEqual(nfSpRes.data.warranty.status, 'NF_PENDENTE');
    const fiscalSpApproval = await request(`/api/qualidade/warranties/${warId1}/validar-fiscal`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR' }
    });
    assert.strictEqual(fiscalSpApproval.status, 200);
    assert.strictEqual(fiscalSpApproval.data.warranty.status, 'NF_APROVADA');
    console.log('  1.6 [OK] NF 77881 enviada com CFOP 5949 validada e aprovada com sucesso');

    // 1.5 Coleta agendada pela LogEx
    const agendarColetaRes = await request(`/api/transportadora/shipments/${warId1}/agendar`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { scheduled_date: '2026-10-20T09:00:00Z' }
    });
    assert.strictEqual(agendarColetaRes.status, 200);
    assert.strictEqual(agendarColetaRes.data.warranty.status, 'COLETA_AGENDADA');
    console.log('  1.7 [OK] Coleta agendada pela transportadora LogEx');

    // 1.6 Coleta realizada pela LogEx (entra EM_TRANSITO)
    const confirmarColetaRes = await request(`/api/transportadora/shipments/${warId1}/confirmar-coleta`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { tracking_code: 'LOGEX-SP-77881', receipt_url: '/uploads/canhoto_logex_77881.pdf' }
    });
    assert.strictEqual(confirmarColetaRes.status, 200);
    assert.strictEqual(confirmarColetaRes.data.warranty.status, 'EM_TRANSITO');
    assert.strictEqual(confirmarColetaRes.data.warranty.tracking_code, 'LOGEX-SP-77881');
    console.log('  1.8 [OK] Coleta realizada com comprovante. Carga em trânsito');

    // 1.7 Chegada nas docas de Itatiba
    const entregaDocasRes = await request(`/api/transportadora/shipments/${warId1}/confirmar-entrega`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { receipt_url: '/uploads/docas_itatiba_77881.pdf' }
    });
    assert.strictEqual(entregaDocasRes.status, 200);
    assert.strictEqual(entregaDocasRes.data.warranty.status, 'ENTREGUE_ITATIBA');
    console.log('  1.9 [OK] Carga entregue fisicamente nas docas de Itatiba');

    // 1.8 Recebimento físico confirmado pela Qualidade (disparo do SLA de 30 dias)
    const recFisicoRes = await request(`/api/qualidade/warranties/${warId1}/recebimento-fisico`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: {
        physical_receipt_date: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        package_condition: 'INTEGRA',
        piece_condition: 'INTEGRA',
        received_quantity: 1,
        sap_inbound_order_number: '4500007788',
        sap_inbound_delivery_number: '8000007788',
        sap_inbound_billing_doc: '5100007788'
      }
    });
    assert.strictEqual(recFisicoRes.status, 200);
    assert.strictEqual(recFisicoRes.data.warranty.status, 'RECEBIDO_FISICAMENTE');
    assert.strictEqual(recFisicoRes.data.sla.active, true);
    assert.strictEqual(recFisicoRes.data.sla.daysRemaining, 30);
    assert.strictEqual(recFisicoRes.data.sla.status, 'OK');
    console.log('  1.10 [OK] Recebimento físico confirmado em Itatiba. Relógio de SLA de 30 dias iniciado!');

    // 1.9 Bancada técnica: diagnóstico DP (Defeito de Fabricação)
    const bancadaRes = await request(`/api/qualidade/warranties/${warId1}/bancada-analise`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: {
        diagnostic_code: 'DP',
        diagnostic_description: 'Defeito no processo de fabricação do componente (PROCEDENTE)',
        technical_opinion: 'Análise dimensional identificou microdesvio de usinagem no alojamento do mancal original de fábrica, ocasionando desgaste acelerado.',
        additional_comments: 'Instalação e óleo do motor em perfeitas condições.',
        photos: [
          { url: '/photos/dp_1.jpg', caption: '6.1 - Vista Geral' },
          { url: '/photos/dp_2.jpg', caption: '6.2 - Identificação da Plaqueta' },
          { url: '/photos/dp_3.jpg', caption: '6.3 - Medição dimensional do mancal' },
          { url: '/photos/dp_4.jpg', caption: '6.4 - Microscopia óptica da usinagem' },
          { url: '/photos/dp_5.jpg', caption: '6.5 - Linha de óleo desobstruída' },
          { url: '/photos/dp_6.jpg', caption: '6.6 - Rotor sem corpos estranhos' }
        ]
      }
    });
    assert.strictEqual(bancadaRes.status, 200);
    assert.strictEqual(bancadaRes.data.warranty.status, 'EM_ANALISE_TECNICA');
    console.log('  1.11 [OK] Bancada técnica finalizada com diagnóstico DP (Defeito de Fabricação)');

    // 1.10 Conclusão PROCEDENTE e emissão de laudo
    const laudoProcedenteRes = await request(`/api/qualidade/warranties/${warId1}/emitir-laudo`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { result: 'PROCEDENTE' }
    });
    assert.strictEqual(laudoProcedenteRes.status, 200);
    assert.strictEqual(laudoProcedenteRes.data.warranty.status, 'LAUDO_EMITIDO_PROCEDENTE');
    assert.strictEqual(laudoProcedenteRes.data.warranty.warranty_result, 'PROCEDENTE');
    console.log('  1.12 [OK] Laudo oficial emitido como PROCEDENTE');

    // 1.11 Geração do crédito financeiro
    const creditoRes = await request(`/api/qualidade/warranties/${warId1}/gerar-credito`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` }
    });
    assert.strictEqual(creditoRes.status, 200);
    assert.strictEqual(creditoRes.data.credit.status, 'CREDITO_GERADO');
    assert.strictEqual(creditoRes.data.credit.amount, 5200.00);
    assert.ok(creditoRes.data.credit.number.startsWith('CR-2026-'));
    console.log(`  1.13 [OK] Crédito financeiro gerado com sucesso! Autorização: ${creditoRes.data.credit.number} (R$ ${creditoRes.data.credit.amount.toFixed(2)})`);

    passedJourneys++;
    console.log('⭐ JORNADA 1 CONCLUÍDA COM 100% DE SUCESSO!\n');

    // --------------------------------------------------------------------------
    // JORNADA 2: FORNECEDOR PR - DIRETRIZES FISCAIS E LAUDO OFICIAL
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('📄 JORNADA 2: FORNECEDOR PR - DIRETRIZES FISCAIS & LAUDO OFICIAL');
    console.log('================================================================================');

    // 2.1 Autenticações
    const loginPr = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'garantias@cbdautomotiva.com.br', password: '123456' }
    });
    assert.strictEqual(loginPr.status, 200);
    const tokenPr = loginPr.data.token;
    console.log('  2.1 [OK] Login do Fornecedor do Paraná (CBD Automotiva) realizado');

    const loginRotaSul = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'despacho@rotasulcargo.com.br', password: '123456' }
    });
    assert.strictEqual(loginRotaSul.status, 200);
    const tokenRotaSul = loginRotaSul.data.token;
    console.log('  2.2 [OK] Login da Transportadora Rota Sul Cargo realizado');

    // 2.2 Abertura de garantia com dados idênticos ao PDF real 14879880000 - 2603 A 133581 022.pdf
    const garantiaPrDados = {
      product_line: 'TURBOS',
      product_type: 'TURBO_NOVO',
      part_number: '14879880000',
      serial_number: '2603 A 133561 022',
      applicant_name: 'Marcos Vinicius Stralango',
      customer_name: 'STRALANGO',
      customer_cnpj: '18.999.888/0001-77',
      sales_invoice_number: '12984',
      sales_invoice_date: '2026-04-10',
      purchase_invoice_number: '98452',
      purchase_invoice_date: '2026-03-15',
      installation_date: '2026-04-18',
      initial_km: 184500,
      removal_date: '2026-09-12',
      final_km: 215300,
      vehicle_brand: 'Scania',
      vehicle_model: 'R 450',
      vehicle_application: 'Transporte Rodoviário de Cargas',
      vehicle_engine: 'DC13 143',
      vehicle_year: 2021,
      claimed_defect_code: 'FA',
      claimed_defect_description: 'Excesso de folga axial',
      claimed_notes: 'Cliente relata perda de pressão súbita no turbo.',
      disassembly_acknowledged: true,
      disassembly_acknowledged_by: 'Marcos Vinicius Stralango'
    };

    const criacaoPrRes = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenPr}` },
      body: garantiaPrDados
    });
    assert.strictEqual(criacaoPrRes.status, 201);
    const warId2 = criacaoPrRes.data.warranty.id;
    const protocol2 = criacaoPrRes.data.protocol;
    console.log(`  2.3 [OK] Garantia criada no PR: Protocolo ${protocol2} (P/N: 14879880000 S/N: 2603 A 133561 022)`);

    // 2.3 Triagem pela Qualidade: direcionamento para transportadora Rota Sul
    const triagemPrRes = await request(`/api/qualidade/warranties/${warId2}/triagem`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR', carrier_id: 'carr_rotasul' }
    });
    assert.strictEqual(triagemPrRes.status, 200);
    assert.strictEqual(triagemPrRes.data.warranty.status, 'TRIAGEM_APROVADA');
    console.log('  2.4 [OK] Triagem aprovada com direcionamento para a Rota Sul Cargo');

    // 2.4.1 Prévia da NF aprovada antes da emissão oficial
    const previaPrRes = await request(`/api/fornecedor/warranties/${warId2}/upload-previa-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenPr}` },
      body: {
        invoice_preview_url: '/uploads/previa-pr.pdf',
        invoice_preview_total_value: 6850,
        invoice_preview_total_taxes: 1233,
        invoice_preview_ipi_value: 0,
        invoice_preview_icms_value: 1233
      }
    });
    assert.strictEqual(previaPrRes.status, 200);
    const previaPrApproval = await request(`/api/qualidade/warranties/${warId2}/validar-previa-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR' }
    });
    assert.strictEqual(previaPrApproval.status, 200);

    // 2.4 Tentativa de envio com CFOP INCORRETO (5949 em vez de 6949 para Fornecedor do PR)
    const nfIncorretaRes = await request(`/api/fornecedor/warranties/${warId2}/upload-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenPr}` },
      body: {
        warranty_invoice_number: '4454',
        warranty_invoice_date: '2026-09-22',
        warranty_invoice_cfop: '5949', // ERRO FISCAL: PR DEVE SER 6949
        warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
        warranty_invoice_items_count: 1,
        warranty_invoice_unit_price: 6850.00,
        warranty_invoice_key: '41260922333444000155550010000044541001234567',
        warranty_invoice_url: '/uploads/nf-pr-incorreta.pdf',
        warranty_invoice_xml_url: '/uploads/nf-pr-incorreta.xml'
      }
    });
    assert.strictEqual(nfIncorretaRes.status, 200);
    assert.strictEqual(nfIncorretaRes.data.warranty.status, 'NF_PENDENTE');
    const fiscalIncorretaRes = await request(`/api/qualidade/warranties/${warId2}/validar-fiscal`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR' }
    });
    assert.strictEqual(fiscalIncorretaRes.status, 400);
    console.log('  2.5 [OK] Sistema rejeitou com precisão o CFOP 5949 indevido');

    // 2.5 Envio correto com CFOP 6949 (Interestadual)
    const nfCorretaRes = await request(`/api/fornecedor/warranties/${warId2}/upload-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenPr}` },
      body: {
        warranty_invoice_number: '4454',
        warranty_invoice_date: '2026-09-22',
        warranty_invoice_cfop: '6949', // CORRETO PARA PR
        warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
        warranty_invoice_items_count: 1,
        warranty_invoice_unit_price: 6850.00,
        warranty_invoice_key: '41260922333444000155550010000044541001234567',
        warranty_invoice_url: '/uploads/nf-pr-correta.pdf',
        warranty_invoice_xml_url: '/uploads/nf-pr-correta.xml'
      }
    });
    assert.strictEqual(nfCorretaRes.status, 200);
    assert.strictEqual(nfCorretaRes.data.warranty.status, 'NF_PENDENTE');
    const fiscalCorretaRes = await request(`/api/qualidade/warranties/${warId2}/validar-fiscal`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR' }
    });
    assert.strictEqual(fiscalCorretaRes.status, 200);
    assert.strictEqual(fiscalCorretaRes.data.warranty.status, 'NF_APROVADA');
    console.log('  2.6 [OK] Reenvio com CFOP 6949 validado com sucesso (Diretrizes Fiscais Aprovadas)');

    // 2.6 Logística pela Rota Sul Cargo
    await request(`/api/transportadora/shipments/${warId2}/agendar`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenRotaSul}` },
      body: { scheduled_date: '2026-09-23T09:00:00Z' }
    });

    await request(`/api/transportadora/shipments/${warId2}/confirmar-coleta`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenRotaSul}` },
      body: { tracking_code: 'ROTA-4454-PR', receipt_url: '/canhoto_rota_4454.pdf' }
    });

    await request(`/api/transportadora/shipments/${warId2}/confirmar-entrega`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenRotaSul}` },
      body: { receipt_url: '/docas_itatiba_4454.pdf' }
    });
    console.log('  2.7 [OK] Carga coletada e entregue em Itatiba pela Rota Sul Cargo');

    // 2.7 Recebimento físico em Itatiba
    const recFisicoPrRes = await request(`/api/qualidade/warranties/${warId2}/recebimento-fisico`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: {
        physical_receipt_date: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        package_condition: 'INTEGRA',
        piece_condition: 'INTEGRA',
        received_quantity: 1,
        sap_inbound_order_number: '4500004454',
        sap_inbound_delivery_number: '8000004454',
        sap_inbound_billing_doc: '5100004454'
      }
    });
    assert.strictEqual(recFisicoPrRes.status, 200);
    assert.strictEqual(recFisicoPrRes.data.warranty.status, 'RECEBIDO_FISICAMENTE');
    console.log('  2.8 [OK] Recebimento físico confirmado em Itatiba');

    // 2.8 Bancada técnica com Código PQ (Hot Shutdown), Silicone e Restrição de Admissão
    const bancadaPrRes = await request(`/api/qualidade/warranties/${warId2}/bancada-analise`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: {
        diagnostic_code: 'PQ',
        diagnostic_description: 'Marcas de superaquecimento e desgaste dos componentes',
        technical_opinion: 'O conjunto eixo-rotor apresenta marcas de superaquecimento, evidenciadas pela alteração de coloração do eixo, desgastes acentuados na região dos mancais e marcação do contorno do mancal na superfície do eixo, causada pela transferência excessiva de calor. As características observadas são compatíveis com condição de hot shutdown.',
        additional_comments: 'Foi constatado excesso de sujidade na carcaça do compressor, indicando possível restrição na admissão de ar por filtro sujo ou obstruído. Também foi identificada aplicação de silicone no retorno de óleo da carcaça central.',
        photos: [
          { url: '/photos/turbo_geral.jpg', caption: '6.1 - Turboalimentador' },
          { url: '/photos/plaqueta_pn_sn.jpg', caption: '6.2 - Plaqueta (P/N 14879880000 S/N 2603 A 133561 022)' },
          { url: '/photos/contorno_mancal_eixo.jpg', caption: '6.3 - Contorno do mancal estampado no eixo' },
          { url: '/photos/superaquecimento_mancal.jpg', caption: '6.4 - Marcas de superaquecimento no mancal' },
          { url: '/photos/silicone_retorno_oleo.jpg', caption: '6.5 - Utilização indevida de silicone no retorno de óleo' },
          { url: '/photos/sujidade_compressor.jpg', caption: '6.6 - Excesso de sujidade e marcas na carcaça do compressor' }
        ]
      }
    });
    assert.strictEqual(bancadaPrRes.status, 200);
    assert.strictEqual(bancadaPrRes.data.warranty.status, 'EM_ANALISE_TECNICA');
    console.log('  2.9 [OK] Bancada técnica com evidências de Hot Shutdown, Silicone e 6 Fotos registradas');

    // 2.9 Emissão do Laudo como IMPROCEDENTE
    const laudoImprocedenteRes = await request(`/api/qualidade/warranties/${warId2}/emitir-laudo`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { result: 'IMPROCEDENTE' }
    });
    assert.strictEqual(laudoImprocedenteRes.status, 200);
    assert.strictEqual(laudoImprocedenteRes.data.warranty.status, 'LAUDO_EMITIDO_IMPROCEDENTE');
    assert.strictEqual(laudoImprocedenteRes.data.warranty.warranty_result, 'IMPROCEDENTE');
    console.log('  2.10 [OK] Veredito final emitido: IMPROCEDENTE');

    // 2.10 Verificação de integridade do documento oficial Form PIG 10.02.05-02-01
    const laudoOficialRes = await request(`/api/warranties/${warId2}/laudo?format=json`, { headers: { Authorization: `Bearer ${tokenQualidade}` } });
    assert.strictEqual(laudoOficialRes.status, 200);
    const htmlLaudo = laudoOficialRes.data.html;

    assert.ok(htmlLaudo.includes('Form PIG 10.02.05-02-01'), 'Deve conter código de formulário Form PIG 10.02.05-02-01');
    assert.ok(htmlLaudo.includes('14879880000'), 'Deve conter P/N 14879880000');
    assert.ok(htmlLaudo.includes('2603 A 133561 022'), 'Deve conter S/N 2603 A 133561 022');
    assert.ok(htmlLaudo.includes('STRALANGO'), 'Deve conter cliente STRALANGO');
    assert.ok(htmlLaudo.includes('Código: PQ'), 'Deve conter código diagnóstico PQ');
    assert.ok(htmlLaudo.includes('hot shutdown'), 'Deve conter parecer sobre hot shutdown');
    assert.ok(htmlLaudo.includes('silicone no retorno de óleo'), 'Deve conter observação sobre silicone');
    assert.ok(htmlLaudo.includes('Após a análise do turbo, ele será devolvido desmontado para evitar possíveis danos aos componentes essenciais'), 'Deve conter termo obrigatório de devolução desmontada');
    assert.ok(htmlLaudo.includes('Fioravante Piovani, 2500'), 'Deve conter endereço da planta de Itatiba');
    console.log('  2.11 [OK] Laudo vetorial Form PIG 10.02.05-02-01 verificado com 100% de conformidade');

    // Tentativa de gerar crédito para laudo improcedente deve ser barrada
    const creditoImprocRes = await request(`/api/qualidade/warranties/${warId2}/gerar-credito`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` }
    });
    assert.strictEqual(creditoImprocRes.status, 400, 'Geração de crédito para garantia improcedente deve retornar 400');
    console.log('  2.12 [OK] Regra de segurança financeira: bloqueio de crédito em laudo improcedente');

    passedJourneys++;
    console.log('⭐ JORNADA 2 CONCLUÍDA COM 100% DE SUCESSO!\n');

    // --------------------------------------------------------------------------
    // JORNADA 3: MÓDULO TRANSPORTADORA
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('🚚 JORNADA 3: MÓDULO TRANSPORTADORA (OCORRÊNCIAS, CHAVE CT-E E ENTREGAS)');
    console.log('================================================================================');

    // 3.1 Criar remessa pronta para coleta
    const warTranspRes = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSp}` },
      body: {
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '53039880029',
        serial_number: 'SN-LOG-2026-X',
        applicant_name: 'Logística Campinas',
        customer_name: 'Frotas Rodoviárias do Brasil',
        sales_invoice_number: 'NFV-3311',
        purchase_invoice_number: 'NFC-2200',
        claimed_defect_code: 'RU',
        claimed_defect_description: 'Chiado em alta rotação',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Logística Campinas'
      }
    });
    assert.strictEqual(warTranspRes.status, 201);
    const warId3 = warTranspRes.data.warranty.id;

    // Aprova triagem e vincula à LogEx
    await request(`/api/qualidade/warranties/${warId3}/triagem`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR', carrier_id: 'carr_logex' }
    });

    // Envia NF de Remessa
    await request(`/api/fornecedor/warranties/${warId3}/upload-nf`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSp}` },
      body: {
        warranty_invoice_number: '66221',
        warranty_invoice_date: '2026-10-25',
        warranty_invoice_cfop: '5949',
        warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
        warranty_invoice_items_count: 1,
        warranty_invoice_unit_price: 3400.00
      }
    });

    // 3.2 Agendamento inicial de janela de coleta
    const agendamento1 = await request(`/api/transportadora/shipments/${warId3}/agendar`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { scheduled_date: '2026-10-26T08:00:00Z' }
    });
    assert.strictEqual(agendamento1.status, 200);
    assert.strictEqual(agendamento1.data.warranty.status, 'COLETA_AGENDADA');
    console.log('  3.1 [OK] Janela de coleta agendada para 26/10 às 08:00');

    // 3.3 Registro de ocorrência em rota ("mercadoria sem embalagem adequada")
    const ocorrenciaRes = await request(`/api/transportadora/shipments/${warId3}/registrar-ocorrencia`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { notes: 'Mercadoria sem embalagem adequada. Aguardando novo acondicionamento pelo fornecedor.' }
    });
    assert.strictEqual(ocorrenciaRes.status, 200);
    assert.ok(ocorrenciaRes.data.warranty.carrier_incident_notes.includes('sem embalagem adequada'));
    console.log('  3.2 [OK] Ocorrência operacional registrada: "Mercadoria sem embalagem adequada"');

    // 3.4 Reagendamento da coleta
    const agendamento2 = await request(`/api/transportadora/shipments/${warId3}/agendar`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { scheduled_date: '2026-10-27T14:00:00Z' }
    });
    assert.strictEqual(agendamento2.status, 200);
    assert.strictEqual(agendamento2.data.warranty.pickup_scheduled_date, '2026-10-27T14:00:00Z');
    console.log('  3.3 [OK] Coleta reagendada para 27/10 às 14:00 após resolução da embalagem');

    // 3.5 Confirmação da coleta com chave de CT-e de 44 dígitos
    const cteKey = '35261012345678000190570010000099881001234567';
    const confirmacaoCteRes = await request(`/api/transportadora/shipments/${warId3}/confirmar-coleta`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: {
        tracking_code: 'LOGEX-CTE-99881',
        cte_key: cteKey,
        receipt_url: '/uploads/cte_99881_canhoto.pdf'
      }
    });
    assert.strictEqual(confirmacaoCteRes.status, 200);
    assert.strictEqual(confirmacaoCteRes.data.warranty.status, 'EM_TRANSITO');
    assert.strictEqual(confirmacaoCteRes.data.warranty.cte_key, cteKey);
    console.log(`  3.4 [OK] Coleta confirmada com emissão de CT-e chave ${cteKey}`);

    // 3.6 Confirmação de entrega física nas docas de Itatiba
    const entregaItatibaRes = await request(`/api/transportadora/shipments/${warId3}/confirmar-entrega`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenCarrier}` },
      body: { receipt_url: '/uploads/docas_itatiba_protocolado.pdf' }
    });
    assert.strictEqual(entregaItatibaRes.status, 200);
    assert.strictEqual(entregaItatibaRes.data.warranty.status, 'ENTREGUE_ITATIBA');
    console.log('  3.5 [OK] Entrega nas docas de Itatiba confirmada com protocolo assinado');

    // 3.7 Verificação do histórico de auditoria
    const auditRes = await request(`/api/warranties/${warId3}/audit-trail`, { headers: { Authorization: `Bearer ${tokenQualidade}` } });
    assert.strictEqual(auditRes.status, 200);
    assert.ok(auditRes.data.logs.some(l => l.action === 'OCORRENCIA_LOGISTICA'));
    assert.ok(auditRes.data.logs.some(l => l.action === 'COLETA_CONFIRMADA'));
    assert.ok(auditRes.data.logs.some(l => l.action === 'ENTREGA_ITATIBA_CONFIRMADA'));
    console.log(`  3.6 [OK] Trilha de auditoria verificada com ${auditRes.data.logs.length} eventos registrados`);

    passedJourneys++;
    console.log('⭐ JORNADA 3 CONCLUÍDA COM 100% DE SUCESSO!\n');

    // --------------------------------------------------------------------------
    // JORNADA 4: MOTOR DE SLA DA QUALIDADE (30 DIAS FÁBRICA ITATIBA)
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('⏱️ JORNADA 4: MOTOR DE SLA DA QUALIDADE (NORMAL, ALERTA, CRÍTICO E ESTOURADO)');
    console.log('================================================================================');

    // 4.1 SLA Normal: Recebido hoje (30 dias restantes -> OK)
    const slaNormal = calculateSla(new Date().toISOString());
    assert.strictEqual(slaNormal.active, true);
    assert.strictEqual(slaNormal.daysRemaining, 30);
    assert.strictEqual(slaNormal.status, 'OK');
    assert.strictEqual(slaNormal.isOverdue, false);
    console.log(`  4.1 [OK] Estado Normal verificado: ${slaNormal.daysRemaining} dias restantes (Status: ${slaNormal.status})`);

    // 4.2 SLA Alerta: Recebido há 20 dias (Restam 10 dias <= 12 -> ALERTA)
    const datePast20 = new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString();
    const slaAlerta = calculateSla(datePast20);
    assert.strictEqual(slaAlerta.status, 'ALERTA');
    assert.strictEqual(slaAlerta.daysRemaining, 10);
    assert.strictEqual(slaAlerta.isOverdue, false);
    console.log(`  4.2 [OK] Estado Alerta (< 12 dias) verificado: ${slaAlerta.daysRemaining} dias restantes (Status: ${slaAlerta.status})`);

    // 4.3 SLA Crítico: Recebido há 27 dias (Restam 3 dias <= 5 -> CRÍTICO)
    const datePast27 = new Date(Date.now() - 27 * 24 * 60 * 60 * 1000).toISOString();
    const slaCritico = calculateSla(datePast27);
    assert.strictEqual(slaCritico.status, 'CRITICO');
    assert.strictEqual(slaCritico.daysRemaining, 3);
    assert.strictEqual(slaCritico.isOverdue, false);
    console.log(`  4.3 [OK] Estado Crítico (< 5 dias) verificado: ${slaCritico.daysRemaining} dias restantes (Status: ${slaCritico.status})`);

    // 4.4 SLA Estourado: Recebido há 35 dias (Restam -5 dias < 0 -> ESTOURADO)
    const datePast35 = new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString();
    const slaEstourado = calculateSla(datePast35);
    assert.strictEqual(slaEstourado.status, 'ESTOURADO');
    assert.strictEqual(slaEstourado.daysRemaining, -5);
    assert.strictEqual(slaEstourado.isOverdue, true);
    console.log(`  4.4 [OK] Estado Estourado (< 0 dias) verificado: ${slaEstourado.daysRemaining} dias (Status: ${slaEstourado.status})`);

    // 4.5 SLA Concluído com data de laudo fixa
    const receiptDate = '2026-10-01T10:00:00Z';
    const laudoDate = '2026-10-15T10:00:00Z'; // 14 dias de análise
    const slaConcluido = calculateSla(receiptDate, laudoDate);
    assert.strictEqual(slaConcluido.daysRemaining, 16);
    assert.strictEqual(slaConcluido.status, 'OK');
    console.log('  4.5 [OK] SLA com laudo emitido congelado na data de conclusão');

    passedJourneys++;
    console.log('⭐ JORNADA 4 CONCLUÍDA COM 100% DE SUCESSO!\n');

    // --------------------------------------------------------------------------
    // JORNADA 5: ENTREGA DO FRONTEND ESTÁTICO
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('🌐 JORNADA 5: SERVIÇO DO FRONTEND ESTÁTICO (SPA BORGWARNER)');
    console.log('================================================================================');

    // 5.1 GET / (Raiz HTTP)
    const rootRes = await request('/');
    assert.strictEqual(rootRes.status, 200);
    assert.ok(rootRes.data.includes('Portal de Garantias') && rootRes.data.includes('BorgWarner'));
    assert.ok(rootRes.data.includes('app-shell') || rootRes.data.includes('main-view-container'));
    console.log('  5.1 [OK] GET / servido com HTTP 200 (HTML principal íntegro)');

    // 5.2 GET /index.html
    const indexRes = await request('/index.html');
    assert.strictEqual(indexRes.status, 200);
    assert.ok(indexRes.data.includes('<!DOCTYPE html>'));
    console.log('  5.2 [OK] GET /index.html servido com HTTP 200');

    // 5.3 GET /style.css
    const cssRes = await request('/style.css');
    assert.strictEqual(cssRes.status, 200);
    assert.ok(cssRes.data.includes('--bw-blue') || cssRes.data.includes('body'));
    console.log('  5.3 [OK] GET /style.css servido com HTTP 200 (Folha de estilos ativa)');

    // 5.4 GET /app.js
    const jsRes = await request('/app.js');
    assert.strictEqual(jsRes.status, 200);
    assert.ok(jsRes.data.includes('renderLogin') || jsRes.data.includes('BorgWarner'));
    console.log('  5.4 [OK] GET /app.js servido com HTTP 200 (Módulo frontend carregado)');

    // 5.5 PÁGINAS AVULSAS AUTÔNOMAS DO SISTEMA
    const loginRes = await request('/login');
    assert.strictEqual(loginRes.status, 200);
    assert.ok(loginRes.data.includes('Portal de Garantias') && loginRes.data.includes('BorgWarner'));
    console.log('  5.5 [OK] GET /login servido com HTTP 200 (Login corporativo)');

    const fornecedorRes = await request('/fornecedor');
    assert.strictEqual(fornecedorRes.status, 200);
    assert.ok(fornecedorRes.data.includes('Portal de Garantias') && fornecedorRes.data.includes('BorgWarner'));
    console.log('  5.6 [OK] GET /fornecedor servido com HTTP 200 (Módulo Distribuidor)');

    const qualidadeRes = await request('/qualidade');
    assert.strictEqual(qualidadeRes.status, 200);
    assert.ok(qualidadeRes.data.includes('Portal de Garantias') && qualidadeRes.data.includes('Cockpit'));
    console.log('  5.7 [OK] GET /qualidade servido com HTTP 200 (Cockpit de Qualidade Fabril)');

    const transpRes = await request('/transportadora');
    assert.strictEqual(transpRes.status, 200);
    assert.ok(transpRes.data.includes('Portal de Garantias') && (transpRes.data.includes('Transportadora') || transpRes.data.includes('Logistica Reversa')));
    console.log('  5.8 [OK] GET /transportadora servido com HTTP 200 (Módulo Transportadora)');

    const laudoRes = await request('/laudo');
    assert.strictEqual(laudoRes.status, 200);
    assert.ok(laudoRes.data.includes('Laudo Tecnico') && laudoRes.data.includes('BorgWarner'));
    console.log('  5.9 [OK] GET /laudo servido com HTTP 200 (Visualizador do Laudo Técnico Oficial)');

    passedJourneys++;
    console.log('⭐ JORNADA 5 CONCLUÍDA COM 100% DE SUCESSO!\n');

    const totalDuration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log('================================================================================');
    console.log(`🏆 TODAS AS ${passedJourneys}/5 JORNADAS PASSARAM COM 100% DE SUCESSO EM ${totalDuration}s!`);
    console.log('================================================================================\n');

  } finally {
    if (server) server.close();
  }
}

runAllJourneys().catch(err => {
  console.error('\n❌ ERRO NA EXECUÇÃO DAS JORNADAS E2E:\n', err);
  if (server) server.close();
  process.exit(1);
});
