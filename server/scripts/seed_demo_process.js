import { db } from '../db/database.js';
import { generateLaudoHtml } from '../services/laudoGenerator.js';

export function getDemoWarrantyProcess() {
  const supplier = db.findById('suppliers', 'sup_0001') || {
    id: 'sup_0001',
    company_name: 'Distribuidora Paulista de Autopeças S/A',
    trade_name: 'Distribuidora Paulista Diesel',
    cnpj: '11.222.333/0001-44',
    state: 'SP',
    city: 'Campinas',
    address: 'Av. das Indústrias, 1500 - Distrito Industrial',
    contact_name: 'João Pedro Alencar',
    contact_email: 'contato@distribuidorapaulista.com.br',
    contact_phone: '(19) 3780-4500'
  };

  const demoWarranty = {
    id: 'war_demo_2026_0001',
    protocol: 'BW-2026-0001',
    supplier_id: 'sup_0001',
    carrier_id: 'carr_logex',
    status: 'CREDITO_GERADO',

    // 17 Campos Obrigatórios da Planilha de Campo
    product_line: 'TURBOS',
    product_type: 'TURBO_NOVO',
    part_number: '14879880000',
    serial_number: '2603 A 133581 022',
    applicant_name: 'Carlos Eduardo Mendes (Chefe de Oficina)',
    customer_name: 'Distribuidora Paulista de Autopeças S/A',
    customer_cnpj: '11.222.333/0001-44',
    customer_state: 'SP',
    sales_invoice_number: '000045890',
    sales_invoice_date: '2026-01-15',
    purchase_invoice_number: '000012984',
    purchase_invoice_date: '2026-01-10',
    installation_date: '2026-01-20',
    initial_km: 142000,
    removal_date: '2026-02-18',
    final_km: 158500,
    total_km: 16500,
    vehicle_brand: 'Scania',
    vehicle_model: 'R 450 Streamline 6x2',
    vehicle_application: 'Transporte Rodoviário Rodotrem de Longa Distância',
    vehicle_engine: 'DC13 143 XPI Euro 6 - 450 CV',
    vehicle_year: 2024,
    claimed_defect_code: 'FA',
    claimed_defect_description: 'Excesso de folga axial',
    claimed_notes: 'Veículo apresentou perda progressiva de rendimento e pressão insuficiente no coletor de admissão com ruído de atrito metálico em aceleração contínua sob carga em rodovia.',

    // Nota Fiscal de Remessa conforme BCA0924 (SP CFOP 5949, 1 item unitário, destinatário Itatiba 61.881.058/0001-86, R$ 4.680,00)
    warranty_invoice_number: '000094821',
    warranty_invoice_date: '2026-02-20',
    warranty_invoice_cfop: '5949',
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 4680.00,
    warranty_invoice_key: '35260211222333000144550010000948211000456789',
    warranty_invoice_url: null,
    fiscal_validation_status: 'APROVADO',
    fiscal_validation_errors: null,
    fiscal_validated_at: '2026-02-21T10:30:00.000Z',
    fiscal_notes: 'Nota Fiscal de Remessa aprovada na auditoria fiscal em conformidade com o Boletim Técnico Fiscal BCA0924 (CFOP 5949 SP, CNPJ BorgWarner Itatiba 61.881.058/0001-86, item unitário).',
    compensation_preference: 'CREDITO',

    // Logística Reversa Homologada
    carrier_name: 'LogEx Cargas (Transportadora Homologada)',
    shipping_date: '2026-02-22T14:20:00.000Z',
    shipping_notes: 'Remessa coletada na expedição do distribuidor e despachada para as docas de Itatiba.',
    pickup_scheduled_date: '2026-02-22T08:00:00.000Z',
    pickup_time_window: 'COMERCIAL (08h-18h)',
    pickup_confirmed_date: '2026-02-22T14:20:00.000Z',
    pickup_driver_name: 'Roberto Alves (Frota LogEx)',
    pickup_vehicle_plate: 'BRA2E26',
    pickup_notes: 'Coleta realizada na doca de expedição do distribuidor.',
    pickup_receipt_url: null,
    tracking_code: 'LOGEX-BW-2026-0001',
    cte_key: '35260212345678000190570010000184201000184201',
    driver_name: 'Roberto Alves (Frota LogEx)',
    volumes_collected: 1,
    delivered_itatiba_date: '2026-02-24T08:45:00.000Z',
    delivered_received_by: 'Portaria Docas BorgWarner Itatiba',
    delivered_itatiba_receipt_url: null,
    delivered_gate_protocol: 'DOC-2026-9812',
    delivered_cargo_condition: 'INTEGRA',
    delivered_notes: 'Volume recebido sem avarias na embalagem externa nas docas da fábrica.',

    // Recebimento Físico na Fábrica de Itatiba e Disparo do SLA de 30 dias
    physical_receipt_date: '2026-02-24T09:15:00.000Z',
    physical_receipt_by: 'Rafael Nunes (Inspetor Docas Itatiba)',
    sla_target_date: '2026-03-26T09:15:00.000Z',
    package_condition: 'INTEGRA_COM_NF_EXTERNA',
    piece_condition: 'CONFORME',
    received_quantity: 1,
    physical_receipt_notes: 'Volume recebido nas docas de Itatiba devidamente lacrado e identificado com NF 000094821. Plaqueta legível e íntegra. Início da contagem regulamentar do SLA de 30 dias.',

    // Formulário PIG 10.02.05-02-01 com Prancha Técnica de 6 Evidências Fotográficas SVG
    photos: [
      '/photos/01_vista_geral_turbocompressor.jpg',
      '/photos/02_plaqueta_identificacao_b2g.jpg',
      '/photos/03_contorno_mancal_eixo_fl.jpg',
      '/photos/04_superaquecimento_eixo_pq.jpg',
      '/photos/05_silicone_flange_retorno_oleo.jpg',
      '/photos/06_sujidade_rotor_compressor_ce.jpg'
    ],
    photo_1_url: '/photos/01_vista_geral_turbocompressor.jpg',
    photo_1_caption: '6.1 - Vista Geral do Componente e Conjunto Rotativo',
    photo_2_url: '/photos/02_plaqueta_identificacao_b2g.jpg',
    photo_2_caption: '6.2 - Plaqueta Identificadora BorgWarner B2G (P/N 14879880000 S/N 2603 A 133581 022)',
    photo_3_url: '/photos/03_contorno_mancal_eixo_fl.jpg',
    photo_3_caption: '6.3 - Contorno e Alojamento dos Mancais / Análise Pericial do Eixo',
    photo_4_url: '/photos/04_superaquecimento_eixo_pq.jpg',
    photo_4_caption: '6.4 - Evidência de Causa Raiz: Metrologia com Desvio Dimensional no Alojamento do Mancal (DP)',
    photo_5_url: '/photos/05_silicone_flange_retorno_oleo.jpg',
    photo_5_caption: '6.5 - Condição de Vedação e Flange de Lubrificação Conforme (Ausência de Silicone)',
    photo_6_url: '/photos/06_sujidade_rotor_compressor_ce.jpg',
    photo_6_caption: '6.6 - Exame da Admissão e Palhetas do Rotor Compressor',

    // Bancada Técnica, Parecer Pericial e Diagnóstico DP (PROCEDENTE)
    technical_analyst_name: 'Rafael Nunes',
    technical_analyst_id: 'usr_analista_rafael',
    diagnostic_code: 'DP',
    diagnosed_defect_code: 'DP',
    diagnostic_description: 'Defeito no processo de fabricação do componente (PROCEDENTE)',
    technical_opinion: 'Análise pericial dimensional e microscópica em bancada laboratorial constatou desvio dimensional fora da tolerância de usinagem original no alojamento do mancal radial (tolerância estipulada em desenho técnico ultrapassada em +0,018 mm). Galeria de óleo perfeitamente desobstruída e ausência de contaminação por óleo abrasivo ou aplicação indevida de silicone. O componente sofreu colapso precoce decorrente de desvio do processo de fabricação na linha de montagem original, caracterizando defeito de fabricação. Parecer pericial conclusivo: PROCEDENTE.',
    additional_comments: 'Sistema de lubrificação do motor do veículo encontra-se rigorosamente dentro dos padrões do fabricante, filtro de ar em excelente estado de conservação, sem ingestão de corpos estranhos no compressor. Garantia técnica deferida com crédito integral autorizado.',
    warranty_result: 'PROCEDENTE',
    laudo_date: '2026-03-02T14:30:00.000Z',

    // Crédito Financeiro Gerado (CR-2026-0001 no valor real de R$ 4.680,00)
    credit_status: 'CREDITO_GERADO',
    credit_number: 'CR-2026-0001',
    credit_auth_number: 'CR-2026-0001',
    credit_amount: 4680.00,
    credit_generated_at: '2026-03-02T15:00:00.000Z',
    rejection_reason: null,

    // Triagem e Prioridade
    triagem_decision: 'APROVAR',
    triagem_priority: 'ALTA',
    triagem_notes: 'Plaqueta BorgWarner legível e dados veiculares consistentes. Remessa autorizada via LogEx Cargas.',

    created_at: '2026-02-19T11:00:00.000Z',
    updated_at: '2026-03-02T15:00:00.000Z'
  };

  demoWarranty.laudo_html = generateLaudoHtml(demoWarranty, supplier);
  return demoWarranty;
}

export function getDemoWarrantyProcess2() {
  const supplier = db.findById('suppliers', 'sup_0001') || {
    id: 'sup_0001',
    company_name: 'Distribuidora Paulista de Autopeças S/A',
    trade_name: 'Distribuidora Paulista Diesel',
    cnpj: '11.222.333/0001-44',
    state: 'SP',
    city: 'Campinas',
    address: 'Av. das Indústrias, 1500 - Distrito Industrial',
    contact_name: 'João Pedro Alencar',
    contact_email: 'contato@distribuidorapaulista.com.br',
    contact_phone: '(19) 3780-4500'
  };

  const demoWarranty2 = {
    id: 'war_demo_2026_0002',
    protocol: 'BW-2026-0002',
    supplier_id: 'sup_0001',
    carrier_id: null,
    status: 'EM_TRANSITO',
    product_line: 'TURBOS',
    product_type: 'TURBO_NOVO',
    part_number: '14879880000',
    serial_number: '2603 A 133581 023',
    applicant_name: 'Joao Pedro Alencar',
    customer_name: 'Distribuidora Paulista de Autopeças S/A',
    customer_cnpj: '11.222.333/0001-44',
    customer_state: 'SP',
    sales_invoice_number: '000045891',
    sales_invoice_date: '2026-10-15',
    purchase_invoice_number: '000012985',
    purchase_invoice_date: '2026-10-10',
    installation_date: '2026-10-20',
    initial_km: 120000,
    removal_date: '2026-11-01',
    final_km: 128500,
    total_km: 8500,
    vehicle_brand: 'Scania',
    vehicle_model: 'R 450 Streamline 6x2',
    vehicle_application: 'Transporte Rodoviário Rodotrem de Longa Distância',
    vehicle_engine: 'DC13 143 XPI Euro 6 - 450 CV',
    vehicle_year: 2024,
    claimed_defect_code: 'FA',
    claimed_defect_description: 'Excesso de folga axial',
    claimed_notes: 'Veículo apresentou perda progressiva de rendimento com ruído metálico em aceleração sob carga.',
    warranty_invoice_number: '000095002',
    warranty_invoice_date: '2026-11-04',
    warranty_invoice_cfop: '5949',
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 4680.00,
    warranty_invoice_key: '35261111222333000144550010000950021000456789',
    warranty_invoice_url: null,
    fiscal_validation_status: 'APROVADO',
    fiscal_validation_errors: null,
    fiscal_validated_at: '2026-11-04T16:45:12.423Z',
    fiscal_notes: 'Nota Fiscal de Remessa aprovada na auditoria fiscal em conformidade com o Boletim Técnico Fiscal BCA0924 (CFOP 5949 SP, CNPJ BorgWarner Itatiba 61.881.058/0001-86, item unitário).',
    compensation_preference: 'CREDITO',
    carrier_name: 'Correios Sedex (Envio Direto pelo Fornecedor)',
    shipping_date: '2026-11-04',
    shipping_notes: 'Peça despachada via Sedex pelo fornecedor Distribuidora Paulista. Acompanhamento de trânsito até docas de Itatiba/SP.',
    pickup_scheduled_date: '2026-11-04',
    pickup_confirmed_date: '2026-11-04T16:50:00.000Z',
    tracking_code: 'SEDEX-BW-2026-0002',
    photos: [
      '/photos/01_vista_geral_turbocompressor.jpg',
      '/photos/02_plaqueta_identificacao_b2g.jpg',
      '/photos/03_contorno_mancal_eixo_fl.jpg',
      '/photos/04_superaquecimento_eixo_pq.jpg',
      '/photos/05_silicone_flange_retorno_oleo.jpg',
      '/photos/06_sujidade_rotor_compressor_ce.jpg'
    ],
    photo_1_url: '/photos/01_vista_geral_turbocompressor.jpg',
    photo_2_url: '/photos/02_plaqueta_identificacao_b2g.jpg',
    photo_3_url: '/photos/03_contorno_mancal_eixo_fl.jpg',
    photo_4_url: '/photos/04_superaquecimento_eixo_pq.jpg',
    photo_5_url: '/photos/05_silicone_flange_retorno_oleo.jpg',
    photo_6_url: '/photos/06_sujidade_rotor_compressor_ce.jpg',
    triagem_decision: 'APROVAR',
    triagem_priority: 'ALTA',
    triagem_notes: 'Plaqueta BorgWarner legível e dados veiculares consistentes. Remessa autorizada.',
    created_at: '2026-11-04T16:00:00.000Z',
    updated_at: '2026-11-04T16:50:00.000Z'
  };

  demoWarranty2.laudo_html = generateLaudoHtml(demoWarranty2, supplier);
  return demoWarranty2;
}

export function getDemoWarrantyProcess3() {
  const supplier = db.findById('suppliers', 'sup_0001') || {
    id: 'sup_0001',
    company_name: 'Distribuidora Paulista de Autopeças S/A',
    trade_name: 'Distribuidora Paulista Diesel',
    cnpj: '11.222.333/0001-44',
    state: 'SP',
    city: 'Campinas',
    address: 'Av. das Indústrias, 1500 - Distrito Industrial',
    contact_name: 'João Pedro Alencar',
    contact_email: 'contato@distribuidorapaulista.com.br',
    contact_phone: '(19) 3780-4500'
  };

  const demoWarranty3 = {
    id: 'war_demo_2026_0003',
    protocol: 'BW-2026-0003',
    supplier_id: 'sup_0001',
    carrier_id: null,
    status: 'NF_APROVADA',
    product_line: 'TURBOS',
    product_type: 'TURBO_NOVO',
    part_number: '11589880020',
    serial_number: '2603 A 144510 099',
    applicant_name: 'Joao Pedro Alencar',
    customer_name: 'Distribuidora Paulista de Autopeças S/A',
    customer_cnpj: '11.222.333/0001-44',
    customer_state: 'SP',
    sales_invoice_number: '000045892',
    sales_invoice_date: '2026-10-20',
    purchase_invoice_number: '000012986',
    purchase_invoice_date: '2026-10-18',
    installation_date: '2026-10-25',
    initial_km: 95000,
    removal_date: '2026-11-02',
    final_km: 104200,
    total_km: 9200,
    vehicle_brand: 'Volvo',
    vehicle_model: 'FH 540 6x4',
    vehicle_application: 'Transporte Rodoviário de Carga',
    vehicle_engine: 'D13C 540 CV Euro 5',
    vehicle_year: 2023,
    claimed_defect_code: 'PQ',
    claimed_defect_description: 'Superaquecimento do eixo / Hot Shutdown com descoloração térmica',
    claimed_notes: 'Superaquecimento no mancal após parada sem marcha lenta recomendada.',
    warranty_invoice_number: '000095003',
    warranty_invoice_date: '2026-11-04',
    warranty_invoice_cfop: '5949',
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 5200.00,
    warranty_invoice_key: '35261111222333000144550010000950031000456790',
    warranty_invoice_url: null,
    fiscal_validation_status: 'APROVADO',
    fiscal_validation_errors: null,
    fiscal_validated_at: '2026-11-04T16:55:00.000Z',
    fiscal_notes: 'Nota Fiscal validada conforme BCA0924 (CFOP 5949 SP, CNPJ Itatiba 61.881.058/0001-86, item unitário).',
    compensation_preference: 'CREDITO',
    carrier_name: null,
    shipping_date: null,
    shipping_notes: null,
    pickup_scheduled_date: null,
    pickup_confirmed_date: null,
    tracking_code: null,
    photos: [
      '/photos/01_vista_geral_turbocompressor.jpg',
      '/photos/02_plaqueta_identificacao_b2g.jpg',
      '/photos/04_superaquecimento_eixo_pq.jpg'
    ],
    photo_1_url: '/photos/01_vista_geral_turbocompressor.jpg',
    photo_2_url: '/photos/02_plaqueta_identificacao_b2g.jpg',
    photo_3_url: '/photos/04_superaquecimento_eixo_pq.jpg',
    triagem_decision: 'APROVAR',
    triagem_priority: 'NORMAL',
    triagem_notes: 'Triagem aprovada. Aguardando envio direto pelo distribuidor.',
    created_at: '2026-11-04T16:30:00.000Z',
    updated_at: '2026-11-04T16:55:00.000Z'
  };

  demoWarranty3.laudo_html = generateLaudoHtml(demoWarranty3, supplier);
  return demoWarranty3;
}

export function getAllDemoProcesses() {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  // Processo 1: Concluído / Procedente / Crédito Gerado
  const p1 = getDemoWarrantyProcess();

  // Processo 2: SLA CRÍTICO (3 dias restantes)
  // Recebido fisicamente há 27 dias nas docas de Itatiba
  const dateReceipt2 = new Date(now - (27 * dayMs)).toISOString();
  const dateTarget2 = new Date(new Date(dateReceipt2).getTime() + (30 * dayMs)).toISOString();
  const p2 = {
    id: 'war_demo_2026_0002',
    protocol: 'BW-2026-0002',
    supplier_id: 'sup_0002',
    carrier_id: 'carr_logex',
    status: 'EM_ANALISE_TECNICA',
    product_line: 'TURBOS',
    product_type: 'TURBO_NOVO',
    part_number: '11589880020',
    serial_number: '2603 A 144510 011',
    applicant_name: 'Guilherme Silveira (Gerente de Frotas)',
    customer_name: 'CBD Automotiva Curitiba',
    customer_cnpj: '22.333.444/0001-55',
    customer_state: 'PR',
    sales_invoice_number: '000032910',
    sales_invoice_date: new Date(now - (40 * dayMs)).toISOString().slice(0, 10),
    purchase_invoice_number: '000088124',
    purchase_invoice_date: new Date(now - (45 * dayMs)).toISOString().slice(0, 10),
    installation_date: new Date(now - (38 * dayMs)).toISOString().slice(0, 10),
    initial_km: 84000,
    removal_date: new Date(now - (30 * dayMs)).toISOString().slice(0, 10),
    final_km: 99400,
    total_km: 15400,
    vehicle_brand: 'Volvo',
    vehicle_model: 'FH 540 6x4 Globetrotter',
    vehicle_application: 'Transporte Canavieiro e Graneleiro Pesado',
    vehicle_engine: 'D13C 540 CV Euro 5',
    vehicle_year: 2023,
    claimed_defect_code: 'PQ',
    claimed_defect_description: 'Superaquecimento do eixo / Hot Shutdown com descoloração térmica',
    claimed_notes: 'Ruptura repentina de pressão com fuligem e descoloração azulada na ponta do eixo.',
    warranty_invoice_number: '000088124',
    warranty_invoice_date: new Date(now - (29 * dayMs)).toISOString().slice(0, 10),
    warranty_invoice_cfop: '6949', // PR para SP
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 5200.00,
    warranty_invoice_key: '41260222333444000155550010000881241000789123',
    fiscal_validation_status: 'APROVADO',
    fiscal_validated_at: new Date(now - (28 * dayMs)).toISOString(),
    fiscal_notes: 'NF de remessa validada sob CFOP 6949 (Interestadual PR -> SP), item unitário e CNPJ Itatiba conforme BCA0924.',
    carrier_name: 'LogEx Cargas (Transportadora Homologada)',
    tracking_code: 'LOGEX-BW-2026-0002',
    physical_receipt_date: dateReceipt2,
    physical_receipt_by: 'Rafael Nunes (Inspetor Docas Itatiba)',
    sla_target_date: dateTarget2,
    package_condition: 'INTEGRA_COM_NF_EXTERNA',
    piece_condition: 'CONFORME',
    received_quantity: 1,
    photos: [
      '/photos/01_vista_geral_turbocompressor.svg',
      '/photos/02_plaqueta_identificacao_b2g.svg',
      '/photos/04_superaquecimento_eixo_pq.svg'
    ],
    triagem_decision: 'APROVAR',
    triagem_priority: 'ALTA',
    compensation_preference: 'TROCA',
    created_at: new Date(now - (31 * dayMs)).toISOString(),
    updated_at: new Date(now - (2 * dayMs)).toISOString()
  };

  // Processo 3: SLA ALERTA (9 dias restantes)
  // Recebido fisicamente há 21 dias nas docas de Itatiba
  const dateReceipt3 = new Date(now - (21 * dayMs)).toISOString();
  const dateTarget3 = new Date(new Date(dateReceipt3).getTime() + (30 * dayMs)).toISOString();
  const p3 = {
    id: 'war_demo_2026_0003',
    protocol: 'BW-2026-0003',
    supplier_id: 'sup_0001',
    carrier_id: 'carr_braspress',
    status: 'RECEBIDO_FISICAMENTE',
    product_line: 'TURBOS',
    product_type: 'CONJUNTO_CENTRAL',
    part_number: '14879880000',
    serial_number: '2603 B 991204 045',
    applicant_name: 'Marcos Vinicius (Mecânico Líder)',
    customer_name: 'Distribuidora Paulista Diesel',
    customer_cnpj: '11.222.333/0001-44',
    customer_state: 'SP',
    sales_invoice_number: '000049102',
    sales_invoice_date: new Date(now - (35 * dayMs)).toISOString().slice(0, 10),
    purchase_invoice_number: '000094912',
    purchase_invoice_date: new Date(now - (38 * dayMs)).toISOString().slice(0, 10),
    installation_date: new Date(now - (33 * dayMs)).toISOString().slice(0, 10),
    initial_km: 210000,
    removal_date: new Date(now - (24 * dayMs)).toISOString().slice(0, 10),
    final_km: 218200,
    total_km: 8200,
    vehicle_brand: 'Mercedes-Benz',
    vehicle_model: 'Actros 2651 6x4',
    vehicle_application: 'Transporte Rodoviário Interestadual',
    vehicle_engine: 'OM 460 LA Euro 5',
    vehicle_year: 2022,
    claimed_defect_code: 'FL',
    claimed_defect_description: 'Folga no eixo por lubrificação inadequada',
    claimed_notes: 'Conjunto central apresentou folga radial perceptível e vazamento de óleo no lado da turbina.',
    warranty_invoice_number: '000094912',
    warranty_invoice_date: new Date(now - (23 * dayMs)).toISOString().slice(0, 10),
    warranty_invoice_cfop: '5949', // SP interno
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 3100.00,
    fiscal_validation_status: 'APROVADO',
    fiscal_validated_at: new Date(now - (22 * dayMs)).toISOString(),
    carrier_name: 'Braspress Transportes Urgentes',
    tracking_code: 'BP-BW-2026-0003',
    physical_receipt_date: dateReceipt3,
    physical_receipt_by: 'Rafael Nunes (Inspetor Docas Itatiba)',
    sla_target_date: dateTarget3,
    package_condition: 'INTEGRA_COM_NF_EXTERNA',
    piece_condition: 'CONFORME',
    received_quantity: 1,
    photos: [
      '/photos/01_vista_geral_turbocompressor.svg',
      '/photos/03_contorno_mancal_eixo_fl.svg'
    ],
    triagem_decision: 'APROVAR',
    triagem_priority: 'MEDIA',
    compensation_preference: 'TROCA',
    created_at: new Date(now - (25 * dayMs)).toISOString(),
    updated_at: new Date(now - (21 * dayMs)).toISOString()
  };

  // Processo 4: SLA NO PRAZO (22 dias restantes)
  // Recebido fisicamente há 8 dias nas docas de Itatiba
  const dateReceipt4 = new Date(now - (8 * dayMs)).toISOString();
  const dateTarget4 = new Date(new Date(dateReceipt4).getTime() + (30 * dayMs)).toISOString();
  const p4 = {
    id: 'war_demo_2026_0004',
    protocol: 'BW-2026-0004',
    supplier_id: 'sup_0003',
    carrier_id: 'carr_logex',
    status: 'RECEBIDO_FISICAMENTE',
    product_line: 'THERMAL',
    product_type: 'VENTILADOR',
    part_number: '17489880015',
    serial_number: 'TH-8842-2026-09',
    applicant_name: 'Renato Vasconcelos (Encarregado)',
    customer_name: 'Dpaschoal Resende',
    customer_cnpj: '33.444.555/0001-66',
    customer_state: 'RJ',
    sales_invoice_number: '000078120',
    sales_invoice_date: new Date(now - (20 * dayMs)).toISOString().slice(0, 10),
    purchase_invoice_number: '000012480',
    purchase_invoice_date: new Date(now - (22 * dayMs)).toISOString().slice(0, 10),
    installation_date: new Date(now - (18 * dayMs)).toISOString().slice(0, 10),
    initial_km: 62000,
    removal_date: new Date(now - (11 * dayMs)).toISOString().slice(0, 10),
    final_km: 67300,
    total_km: 5300,
    vehicle_brand: 'Scania',
    vehicle_model: 'P 360 4x2',
    vehicle_application: 'Distribuição Urbana e Regional',
    vehicle_engine: 'DC09 Euro 5',
    vehicle_year: 2023,
    claimed_defect_code: 'OB',
    claimed_defect_description: 'Ruptura em palheta de ventilador com vibração',
    claimed_notes: 'Palheta do ventilador rompeu na fixação sem colisão externa ou impacto visível.',
    warranty_invoice_number: '000012480',
    warranty_invoice_date: new Date(now - (10 * dayMs)).toISOString().slice(0, 10),
    warranty_invoice_cfop: '6949', // RJ para SP
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 2450.00,
    fiscal_validation_status: 'APROVADO',
    fiscal_validated_at: new Date(now - (9 * dayMs)).toISOString(),
    carrier_name: 'LogEx Cargas (Transportadora Homologada)',
    tracking_code: 'LOGEX-BW-2026-0004',
    physical_receipt_date: dateReceipt4,
    physical_receipt_by: 'Rafael Nunes (Inspetor Docas Itatiba)',
    sla_target_date: dateTarget4,
    package_condition: 'INTEGRA_COM_NF_EXTERNA',
    piece_condition: 'CONFORME',
    received_quantity: 1,
    photos: [
      '/photos/17_ventilador_ruptura_palheta_ob.svg'
    ],
    triagem_decision: 'APROVAR',
    triagem_priority: 'NORMAL',
    compensation_preference: 'TROCA',
    created_at: new Date(now - (12 * dayMs)).toISOString(),
    updated_at: new Date(now - (8 * dayMs)).toISOString()
  };

  // Processo 5: SLA ESTOURADO (-2 dias restantes / 0d)
  // Recebido fisicamente há 32 dias nas docas de Itatiba
  const dateReceipt5 = new Date(now - (32 * dayMs)).toISOString();
  const dateTarget5 = new Date(new Date(dateReceipt5).getTime() + (30 * dayMs)).toISOString();
  const p5 = {
    id: 'war_demo_2026_0005',
    protocol: 'BW-2026-0005',
    supplier_id: 'sup_0004',
    carrier_id: 'carr_viarapida',
    status: 'EM_ANALISE_TECNICA',
    product_line: 'TURBOS',
    product_type: 'TURBO_REMAN',
    part_number: '14879880000',
    serial_number: 'RM-5501-2025-88',
    applicant_name: 'Luciano Ferraz (Supervisor Técnico)',
    customer_name: 'Maringa Porto Alegre',
    customer_cnpj: '44.555.666/0001-77',
    customer_state: 'RS',
    sales_invoice_number: '000067890',
    sales_invoice_date: new Date(now - (45 * dayMs)).toISOString().slice(0, 10),
    purchase_invoice_number: '000039201',
    purchase_invoice_date: new Date(now - (48 * dayMs)).toISOString().slice(0, 10),
    installation_date: new Date(now - (43 * dayMs)).toISOString().slice(0, 10),
    initial_km: 198000,
    removal_date: new Date(now - (35 * dayMs)).toISOString().slice(0, 10),
    final_km: 211500,
    total_km: 13500,
    vehicle_brand: 'DAF',
    vehicle_model: 'XF 105 510',
    vehicle_application: 'Transporte Rodoviário Graneleiro',
    vehicle_engine: 'PACCAR MX 13',
    vehicle_year: 2021,
    claimed_defect_code: 'CE',
    claimed_defect_description: 'Ingestão de sujeira no rotor compressor',
    claimed_notes: 'Perda de compressão após viagem com desgaste nas aletas da admissão.',
    warranty_invoice_number: '000039201',
    warranty_invoice_date: new Date(now - (34 * dayMs)).toISOString().slice(0, 10),
    warranty_invoice_cfop: '6949', // RS para SP
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 3890.00,
    fiscal_validation_status: 'APROVADO',
    fiscal_validated_at: new Date(now - (33 * dayMs)).toISOString(),
    carrier_name: 'Via Rápida Logística Integrada',
    tracking_code: 'VR-BW-2026-0005',
    physical_receipt_date: dateReceipt5,
    physical_receipt_by: 'Rafael Nunes (Inspetor Docas Itatiba)',
    sla_target_date: dateTarget5,
    package_condition: 'INTEGRA_COM_NF_EXTERNA',
    piece_condition: 'CONFORME',
    received_quantity: 1,
    photos: [
      '/photos/01_vista_geral_turbocompressor.svg',
      '/photos/06_sujidade_rotor_compressor_ce.svg'
    ],
    triagem_decision: 'APROVAR',
    triagem_priority: 'ALTA',
    compensation_preference: 'TROCA',
    created_at: new Date(now - (36 * dayMs)).toISOString(),
    updated_at: new Date(now - (3 * dayMs)).toISOString()
  };

  // Processo 6: EM TRÂNSITO (Aguardando Chegada em Itatiba)
  const p6 = {
    id: 'war_demo_2026_0006',
    protocol: 'BW-2026-0006',
    supplier_id: 'sup_0001',
    carrier_id: 'carr_logex',
    status: 'EM_TRANSITO',
    product_line: 'TURBOS',
    product_type: 'TURBO_NOVO',
    part_number: '14879880000',
    serial_number: '2603 A 190234 001',
    applicant_name: 'Carlos Eduardo Mendes (Chefe de Oficina)',
    customer_name: 'Distribuidora Paulista Diesel',
    customer_cnpj: '11.222.333/0001-44',
    customer_state: 'SP',
    sales_invoice_number: '000088192',
    sales_invoice_date: new Date(now - (10 * dayMs)).toISOString().slice(0, 10),
    purchase_invoice_number: '000095104',
    purchase_invoice_date: new Date(now - (12 * dayMs)).toISOString().slice(0, 10),
    installation_date: new Date(now - (9 * dayMs)).toISOString().slice(0, 10),
    initial_km: 110000,
    removal_date: new Date(now - (4 * dayMs)).toISOString().slice(0, 10),
    final_km: 112100,
    total_km: 2100,
    vehicle_brand: 'Scania',
    vehicle_model: 'G 450 6x2',
    vehicle_application: 'Transporte Rodoviário de Cargas',
    vehicle_engine: 'DC13 Euro 6',
    vehicle_year: 2024,
    claimed_defect_code: 'SI',
    claimed_defect_description: 'Presença indevida de silicone no flange de retorno de óleo',
    claimed_notes: 'Vazamento constatado na vedação inferior do bloco.',
    warranty_invoice_number: '000095104',
    warranty_invoice_date: new Date(now - (3 * dayMs)).toISOString().slice(0, 10),
    warranty_invoice_cfop: '5949', // SP interno
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86',
    warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 4680.00,
    fiscal_validation_status: 'APROVADO',
    fiscal_validated_at: new Date(now - (2 * dayMs)).toISOString(),
    carrier_name: 'LogEx Cargas (Transportadora Homologada)',
    shipping_date: new Date(now - (1 * dayMs)).toISOString(),
    tracking_code: 'LOGEX-BW-2026-0006',
    physical_receipt_date: null, // Ainda em trânsito
    photos: [
      '/photos/01_vista_geral_turbocompressor.svg',
      '/photos/05_silicone_flange_retorno_oleo.svg'
    ],
    triagem_decision: 'APROVAR',
    triagem_priority: 'NORMAL',
    compensation_preference: 'TROCA',
    created_at: new Date(now - (4 * dayMs)).toISOString(),
    updated_at: new Date(now - (1 * dayMs)).toISOString()
  };

  // Processo 7: AGUARDANDO TRIAGEM (Abertura recente)
  const p7 = {
    id: 'war_demo_2026_0007',
    protocol: 'BW-2026-0007',
    supplier_id: 'sup_0005',
    carrier_id: null,
    status: 'AGUARDANDO_TRIAGEM',
    product_line: 'THERMAL',
    product_type: 'EMBREAGEM_VISCOSA',
    part_number: '16509880033',
    serial_number: 'EV-9021-2026-03',
    applicant_name: 'Felipe Fontana (Mecânico Especialista)',
    customer_name: 'Autopecas Joinville',
    customer_cnpj: '55.666.777/0001-88',
    customer_state: 'SC',
    sales_invoice_number: '000021940',
    sales_invoice_date: new Date(now - (6 * dayMs)).toISOString().slice(0, 10),
    purchase_invoice_number: '000045190',
    purchase_invoice_date: new Date(now - (8 * dayMs)).toISOString().slice(0, 10),
    installation_date: new Date(now - (5 * dayMs)).toISOString().slice(0, 10),
    initial_km: 78000,
    removal_date: new Date(now - (1 * dayMs)).toISOString().slice(0, 10),
    final_km: 80400,
    total_km: 2400,
    vehicle_brand: 'Iveco',
    vehicle_model: 'Stralis 440 Eurotronic',
    vehicle_application: 'Transporte Rodoviário Fracionado',
    vehicle_engine: 'Cursor 13',
    vehicle_year: 2022,
    claimed_defect_code: 'VT',
    claimed_defect_description: 'Falha de engate viscoso / acoplamento térmico',
    claimed_notes: 'Temperatura do motor elevou em subida de serra devido a não engate da hélice viscosa.',
    physical_receipt_date: null,
    photos: [
      '/photos/16_embreagem_viscosa_thermal_vt.svg'
    ],
    compensation_preference: 'TROCA',
    created_at: new Date(now - (1 * dayMs)).toISOString(),
    updated_at: new Date(now - (1 * dayMs)).toISOString()
  };

  return [p1, p2, p3, p4, p5, p6, p7];
}

export function getDemoAuditLogs() {
  return [
    {
      id: 'log_demo_01',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_sup_0001',
      user_name: 'João Pedro Alencar',
      action: 'SOLICITACAO_CRIADA',
      details: 'Garantia criada pelo fornecedor Distribuidora Paulista Diesel com protocolo BW-2026-0001.',
      created_at: '2026-02-19T11:00:00.000Z'
    },
    {
      id: 'log_demo_02',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'TRIAGEM_APROVAR',
      details: 'Triagem técnica aprovada pela Engenharia de Qualidade. Autorizado envio de NF de remessa com transportadora LogEx Cargas vinculada.',
      created_at: '2026-02-19T15:20:00.000Z'
    },
    {
      id: 'log_demo_03',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_sup_0001',
      user_name: 'João Pedro Alencar',
      action: 'NF_VINCULADA',
      details: 'NF de remessa 000094821 vinculada pelo distribuidor sob CFOP 5949 no valor de R$ 4.680,00.',
      created_at: '2026-02-20T14:10:00.000Z'
    },
    {
      id: 'log_demo_04',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'NF_VALIDADA_SUCESSO',
      details: 'NF de remessa aprovada na auditoria fiscal em conformidade total com o Boletim BCA0924 (Item unitário, destinatário Itatiba 61.881.058/0001-86, CFOP 5949 SP).',
      created_at: '2026-02-21T10:30:00.000Z'
    },
    {
      id: 'log_demo_05',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_carrier_1',
      user_name: 'Operador LogEx Cargas',
      action: 'COLETA_AGENDADA',
      details: 'Coleta agendada pela transportadora LogEx Cargas para 22/02/2026 no período COMERCIAL (08h-18h).',
      created_at: '2026-02-21T14:00:00.000Z'
    },
    {
      id: 'log_demo_06',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_carrier_1',
      user_name: 'Operador LogEx Cargas',
      action: 'COLETA_CONFIRMADA',
      details: 'Coleta realizada no distribuidor pelo motorista Roberto Alves (Placa BRA2E26). Rastreio: LOGEX-BW-2026-0001.',
      created_at: '2026-02-22T14:20:00.000Z'
    },
    {
      id: 'log_demo_07',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_carrier_1',
      user_name: 'Operador LogEx Cargas',
      action: 'ENTREGA_ITATIBA_CONFIRMADA',
      details: 'Carga entregue nas docas da fábrica BorgWarner em Itatiba/SP. Protocolo de romaneio: DOC-2026-9812.',
      created_at: '2026-02-24T08:45:00.000Z'
    },
    {
      id: 'log_demo_08',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'RECEBIMENTO_FISICO_ITATIBA',
      details: 'Peça recebida fisicamente na planta de Itatiba/SP. Condição: INTEGRA_COM_NF_EXTERNA. Contagem regressiva de SLA de 30 dias iniciada. Limite: 26/03/2026.',
      created_at: '2026-02-24T09:15:00.000Z'
    },
    {
      id: 'log_demo_09',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'BANCADA_TECNICA_REGISTRADA',
      details: 'Diagnóstico DP registrado pelo analista Rafael Nunes com registro das 6 evidências fotográficas no formulário PIG 10.02.05-02-01.',
      created_at: '2026-03-02T11:30:00.000Z'
    },
    {
      id: 'log_demo_10',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'LAUDO_OFICIAL_EMITIDO',
      details: 'Laudo Técnico Oficial pericial emitido como PROCEDENTE. Código: DP (Defeito no processo de fabricação do componente).',
      created_at: '2026-03-02T14:30:00.000Z'
    },
    {
      id: 'log_demo_11',
      warranty_id: 'war_demo_2026_0001',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'CREDITO_GERADO',
      details: 'Crédito financeiro aprovado e gerado no valor de R$ 4.680,00. Autorização: CR-2026-0001.',
      created_at: '2026-03-02T15:00:00.000Z'
    },
    {
      id: 'log_demo_12',
      warranty_id: 'war_demo_2026_0002',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'RECEBIMENTO_FISICO_ITATIBA',
      details: 'Peça recebida nas docas de Itatiba. SLA Crítico em andamento.',
      created_at: new Date(Date.now() - (27 * 24 * 60 * 60 * 1000)).toISOString()
    },
    {
      id: 'log_demo_13',
      warranty_id: 'war_demo_2026_0003',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'RECEBIMENTO_FISICO_ITATIBA',
      details: 'Peça recebida nas docas de Itatiba. SLA em Alerta.',
      created_at: new Date(Date.now() - (21 * 24 * 60 * 60 * 1000)).toISOString()
    },
    {
      id: 'log_demo_14',
      warranty_id: 'war_demo_2026_0004',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'RECEBIMENTO_FISICO_ITATIBA',
      details: 'Peça recebida nas docas de Itatiba. SLA no Prazo.',
      created_at: new Date(Date.now() - (8 * 24 * 60 * 60 * 1000)).toISOString()
    },
    {
      id: 'log_demo_15',
      warranty_id: 'war_demo_2026_0005',
      user_id: 'usr_analista_rafael',
      user_name: 'Rafael Nunes',
      action: 'RECEBIMENTO_FISICO_ITATIBA',
      details: 'Peça recebida nas docas de Itatiba. SLA Estourado.',
      created_at: new Date(Date.now() - (32 * 24 * 60 * 60 * 1000)).toISOString()
    }
  ];
}

export async function seedDemoProcess(verbose = true) {
  if (verbose) console.log('[DEMO] Inserindo processos modelo de garantia com prazos de SLA diversificados...');

  // Se a base estiver sem fornecedores, popula a estrutura mestra
  if (!db.tables.suppliers || db.tables.suppliers.length === 0) {
    if (verbose) console.log('[DEMO] Base vazia, executando carga inicial de fornecedores e usuários...');
    const { runSeed } = await import('../db/seed.js');
    runSeed(false);
  }

  const allWarranties = getAllDemoProcesses();
  const demoLogs = getDemoAuditLogs();

  for (const w of allWarranties) {
    const existingIndex = db.tables.warranties.findIndex(
      item => item.id === w.id || item.protocol === w.protocol
    );
    if (existingIndex !== -1) {
      db.tables.warranties.splice(existingIndex, 1);
    }
    db.tables.audit_logs = db.tables.audit_logs.filter(
      l => l.warranty_id !== w.id && l.warranty_id !== w.protocol
    );
    db.tables.warranties.push(w);
  }

  db.tables.audit_logs.push(...demoLogs);

  db.rebuildIndices();
  db.save(true);

  if (verbose) {
    console.log(`[DEMO] Total de ${allWarranties.length} processos de garantia semeados com sucesso!`);
    allWarranties.forEach(w => {
      console.log(`  - ${w.protocol} | Status: ${w.status} | Cliente: ${w.customer_name} | P/N: ${w.part_number}`);
    });
  }

  return allWarranties[0];
}

if (process.argv[1]?.endsWith('seed_demo_process.js')) {
  seedDemoProcess(true);
}
