import assert from 'node:assert';
import http from 'node:http';
import { app } from './server.js';
import { db } from './db/database.js';

const PORT = 3112;
let server;

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(`http://localhost:${PORT}${path}`, options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, headers: res.headers, data: data ? JSON.parse(data) : {} });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, data });
        }
      });
    });
    req.on('error', reject);
    if (options.body) {
      req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
}

async function runInteractiveVerification() {
  console.log('🧪 Iniciando Verificação Completa das Funções Interativas Personalizáveis...\n');
  server = app.listen(PORT);

  try {
    // 1. Autenticação dos atores
    const authCarrier = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { email: 'operacoes@logex.com.br', password: '123456' }
    });
    assert.strictEqual(authCarrier.status, 200);
    const tokenCarrier = authCarrier.data.token;

    const authQualidade = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { email: 'rafael.nunes@borgwarner.com', password: '123456' }
    });
    assert.strictEqual(authQualidade.status, 200);
    const tokenQualidade = authQualidade.data.token;

    const authSup = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { email: 'contato@distribuidorapaulista.com.br', password: '123456' }
    });
    assert.strictEqual(authSup.status, 200);
    const tokenSup = authSup.data.token;

    console.log('✅ 1. Autenticação realizada para Fornecedor, Qualidade e Transportadora.');

    // 2. Criar garantia para teste
    const createRes = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenSup}`
      },
      body: {
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: 'SN-INTERACTIVE-2026',
        applicant_name: 'Engenheiro Interativo',
        customer_name: 'Frotas Customizadas do Brasil Ltda',
        sales_invoice_number: 'NFV-9999',
        purchase_invoice_number: 'NFC-8888',
        claimed_defect_code: 'FA',
        claimed_defect_description: 'Folga axial perceptível'
        ,disassembly_acknowledged: true
        ,disassembly_acknowledged_by: 'Engenheiro Interativo'
      }
    });
    assert.strictEqual(createRes.status, 201);
    const warId = createRes.data.warranty.id;
    console.log(`✅ 2. Garantia criada: Protocolo ${createRes.data.protocol}`);

    // 3. Testar Triagem Interativa com Parecer e Prioridade
    const triagemRes = await request(`/api/qualidade/warranties/${warId}/triagem`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenQualidade}`
      },
      body: {
        decision: 'APROVAR',
        carrier_id: 'carr_logex',
        priority: 'URGENTE',
        instructions: 'Peça prioritária para desmontagem de bancada.',
        reason: 'Aprovado após análise das 3 fotos iniciais.'
      }
    });
    assert.strictEqual(triagemRes.status, 200);
    assert.strictEqual(triagemRes.data.warranty.status, 'TRIAGEM_APROVADA');
    assert.strictEqual(triagemRes.data.warranty.triagem_priority, 'URGENTE');
    console.log('✅ 3. Triagem interativa processada com sucesso.');

    const previaRes = await request(`/api/fornecedor/warranties/${warId}/upload-previa-nf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenSup}` },
      body: { invoice_preview_url: '/uploads/interactive-previa.pdf', invoice_preview_total_value: 5900, invoice_preview_total_taxes: 1062, invoice_preview_ipi_value: 0, invoice_preview_icms_value: 1062 }
    });
    assert.strictEqual(previaRes.status, 200);
    const previaApproval = await request(`/api/qualidade/warranties/${warId}/validar-previa-nf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenQualidade}` },
      body: { decision: 'APROVAR' }
    });
    assert.strictEqual(previaApproval.status, 200);

    // 4. Testar Vinculação de NF (alias /vincular-nf)
    const nfRes = await request(`/api/fornecedor/warranties/${warId}/vincular-nf`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenSup}`
      },
      body: {
        warranty_invoice_number: '88112',
        warranty_invoice_date: '2026-10-31',
        warranty_invoice_cfop: '5949',
        warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
        warranty_invoice_items_count: 1,
        warranty_invoice_unit_price: 5900.00,
        warranty_invoice_key: '35261061881058000186550010000881121009876543',
        warranty_invoice_url: '/uploads/interactive-nf.pdf',
        warranty_invoice_xml_url: '/uploads/interactive-nf.xml'
      }
    });
    assert.strictEqual(nfRes.status, 200);
    assert.strictEqual(nfRes.data.warranty.status, 'NF_PENDENTE');
    const fiscalRes = await request(`/api/qualidade/warranties/${warId}/validar-fiscal`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenQualidade}` }, body: { decision: 'APROVAR' }
    });
    assert.strictEqual(fiscalRes.status, 200);
    console.log('✅ 4. Alias /vincular-nf validado com conformidade fiscal.');

    // 5. Testar Agendamento de Coleta com DATA LIVREMENTE ESCOLHIDA (não fixa!)
    const chosenCustomDate = '2026-11-18';
    const agendarRes = await request(`/api/transportadora/shipments/${warId}/agendar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenCarrier}`
      },
      body: {
        scheduled_date: chosenCustomDate,
        time_window: 'Manhã (08:00 - 12:00)',
        driver_name: 'Carlos Alberto Ferreira',
        vehicle_plate: 'BWG-2026',
        notes: 'Coleta na doca 4 dos fundos, procurar Sr. Marcos.'
      }
    });
    assert.strictEqual(agendarRes.status, 200);
    assert.strictEqual(agendarRes.data.warranty.status, 'COLETA_AGENDADA');
    assert.strictEqual(agendarRes.data.warranty.pickup_scheduled_date, chosenCustomDate);
    assert.strictEqual(agendarRes.data.warranty.pickup_driver_name, 'Carlos Alberto Ferreira');
    assert.strictEqual(agendarRes.data.warranty.pickup_vehicle_plate, 'BWG-2026');
    console.log(`✅ 5. Agendamento com DATA ESCOLHIDA PELO USUÁRIO (${chosenCustomDate}) e dados reais do motorista persistidos.`);

    // 6. Testar Registro de Ocorrência Interativa
    const ocorrRes = await request(`/api/transportadora/shipments/${warId}/registrar-ocorrencia`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenCarrier}`
      },
      body: {
        incident_type: 'Mercadoria não pronta na expedição',
        notes: 'Expedição do distribuidor fechada para balanço no dia agendado.',
        reschedule_date: '2026-11-20'
      }
    });
    assert.strictEqual(ocorrRes.status, 200);
    assert.strictEqual(ocorrRes.data.warranty.status, 'COLETA_COM_OCORRENCIA');
    assert.strictEqual(ocorrRes.data.warranty.carrier_incident_type, 'Mercadoria não pronta na expedição');
    assert.strictEqual(ocorrRes.data.warranty.carrier_reschedule_date, '2026-11-20');
    console.log('✅ 6. Registro de ocorrência interativa gravado com tipo, justificativa e reagendamento.');

    // 7. Testar Confirmação de Coleta (incluindo alias /coletar)
    const cteKeyMock = '35261012345678000190570010000099881001234567';
    const coletarRes = await request(`/api/transportadora/shipments/${warId}/coletar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenCarrier}`
      },
      body: {
        cte_key: cteKeyMock,
        pickup_date: '2026-11-20T10:30:00Z',
        driver_name: 'Carlos Alberto Ferreira',
        volumes_collected: 1,
        tracking_code: 'LOGEX-INTERACTIVE-99881',
        receipt_url: '/uploads/canhotos/canhoto_assinado_real.pdf'
      }
    });
    assert.strictEqual(coletarRes.status, 200);
    assert.strictEqual(coletarRes.data.warranty.status, 'EM_TRANSITO');
    assert.strictEqual(coletarRes.data.warranty.cte_key, cteKeyMock);
    assert.strictEqual(coletarRes.data.warranty.tracking_code, 'LOGEX-INTERACTIVE-99881');
    console.log('✅ 7. Coleta realizada e confirmada via alias /coletar com dados de CT-e e rastreio.');

    // 8. Testar Confirmação de Entrega (incluindo alias /entregar)
    const entregarRes = await request(`/api/transportadora/shipments/${warId}/entregar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenCarrier}`
      },
      body: {
        delivery_date: '2026-11-21T14:15:00Z',
        received_by: 'Portaria Docas BorgWarner Itatiba',
        gate_protocol: 'ROM-ITAT-2026-INTERACTIVE',
        cargo_condition: 'Volumes íntegros e conferidos'
      }
    });
    assert.strictEqual(entregarRes.status, 200);
    assert.strictEqual(entregarRes.data.warranty.status, 'ENTREGUE_ITATIBA');
    assert.strictEqual(entregarRes.data.warranty.delivered_gate_protocol, 'ROM-ITAT-2026-INTERACTIVE');
    console.log('✅ 8. Entrega em Itatiba confirmada via alias /entregar com protocolo de romaneio.');

    // 9. Testar Recebimento Físico com data e conferência (incluindo alias /receber-fisicamente)
    const recFisicoRes = await request(`/api/qualidade/warranties/${warId}/receber-fisicamente`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenQualidade}`
      },
      body: {
        physical_receipt_date: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        package_condition: 'INTEGRA',
        piece_condition: 'CONFORME',
        received_quantity: 1,
        sap_inbound_order_number: '4500008811',
        sap_inbound_delivery_number: '8000008811',
        sap_inbound_billing_doc: '5100008811',
        notes: 'Plaqueta conferida e 100% legível com selo de fábrica.'
      }
    });
    assert.strictEqual(recFisicoRes.status, 200);
    assert.strictEqual(recFisicoRes.data.warranty.status, 'RECEBIDO_FISICAMENTE');
    assert.strictEqual(recFisicoRes.data.sla.active, true);
    assert.strictEqual(recFisicoRes.data.warranty.package_condition, 'INTEGRA');
    console.log('✅ 9. Recebimento físico confirmado via alias /receber-fisicamente com início do SLA de 30 dias.');

    // 11. Testar Emissão de Laudo Técnico Completo com 11 Códigos, Parecer, Fotos e Veredito
    const emitirLaudoRes = await request(`/api/qualidade/warranties/${warId}/emitir-laudo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenQualidade}`
      },
      body: {
        result: 'PROCEDENTE',
        diagnostic_code: 'DP',
        diagnostic_description: 'Defeito no processo de fabricação do componente (PROCEDENTE)',
        technical_opinion: 'Análise dimensional identificou microdesvio de usinagem no alojamento do mancal original de fábrica, ocasionando desgaste acelerado.',
        additional_comments: 'Instalação e linha de óleo do motor em perfeitas condições operacionais.',
        photos: [
          { url: '/photos/turbo_geral.jpg', caption: '6.1 - Vista Geral' },
          { url: '/photos/plaqueta_pn_sn.jpg', caption: '6.2 - Plaqueta Identificadora' },
          { url: '/photos/contorno_mancal_eixo.jpg', caption: '6.3 - Mancal' },
          { url: '/photos/superaquecimento_mancal.jpg', caption: '6.4 - Microscopia' },
          { url: '/photos/silicone_retorno_oleo.jpg', caption: '6.5 - Flange' },
          { url: '/photos/sujidade_compressor.jpg', caption: '6.6 - Rotor' }
        ]
      }
    });
    assert.strictEqual(emitirLaudoRes.status, 200);
    assert.strictEqual(emitirLaudoRes.data.warranty.warranty_result, 'PROCEDENTE');
    assert.strictEqual(emitirLaudoRes.data.warranty.status, 'LAUDO_EMITIDO_PROCEDENTE');
    assert.strictEqual(emitirLaudoRes.data.warranty.diagnostic_code, 'DP');
    assert.ok(emitirLaudoRes.data.warranty.laudo_html.includes('Form PIG 10.02.05-02-01'));
    console.log('✅ 11. Laudo oficial Form PIG 10.02.05-02-01 emitido com 100% de integridade.');

    // 12. Geração de Crédito Financeiro
    const creditoRes = await request(`/api/qualidade/warranties/${warId}/gerar-credito`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenQualidade}`
      }
    });
    assert.strictEqual(creditoRes.status, 200);
    assert.strictEqual(creditoRes.data.credit.status, 'CREDITO_GERADO');
    console.log(`✅ 12. Crédito financeiro gerado com sucesso: ${creditoRes.data.credit.number} (${creditoRes.data.credit.amount})`);

    // 13. Trilha de Auditoria Completa
    const trailRes = await request(`/api/warranties/${warId}/audit-trail`, { headers: { Authorization: `Bearer ${tokenQualidade}` } });
    assert.strictEqual(trailRes.status, 200);
    const actions = trailRes.data.logs.map(l => l.action);
    assert.ok(actions.includes('SOLICITACAO_CRIADA'));
    assert.ok(actions.includes('TRIAGEM_APROVAR'));
    assert.ok(actions.includes('COLETA_AGENDADA'));
    assert.ok(actions.includes('OCORRENCIA_LOGISTICA'));
    assert.ok(actions.includes('COLETA_CONFIRMADA'));
    assert.ok(actions.includes('ENTREGA_ITATIBA_CONFIRMADA'));
    assert.ok(actions.includes('RECEBIMENTO_FISICO_ITATIBA'));
    assert.ok(actions.includes('LAUDO_OFICIAL_EMITIDO'));
    assert.ok(actions.includes('CREDITO_GERADO'));
    console.log(`✅ 13. Trilha de auditoria completa validada com ${trailRes.data.logs.length} eventos históricos.`);

    console.log('\n================================================================================');
    console.log('🏆 TODAS AS FUNÇÕES INTERATIVAS FORAM VALIDADAS E FUNCIONAM 100%!');
    console.log('================================================================================');

  } finally {
    server.close();
  }
}

runInteractiveVerification().catch(err => {
  console.error('❌ Erro durante o teste:', err);
  if (server) server.close();
  process.exit(1);
});
