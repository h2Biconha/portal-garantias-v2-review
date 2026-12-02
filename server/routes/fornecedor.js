import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { validateFiscalInvoice } from '../services/fiscalValidator.js';
import { calculateSla } from '../services/slaCalculator.js';
import { generateLaudoHtml } from '../services/laudoGenerator.js';

export const fornecedorRouter = express.Router();
fornecedorRouter.use(authenticate);

function sanitizeFornecedorWarranty(w) {
  if (!w) return null;
  const { internal_notes, ...safe } = w;
  const procedente = w.is_laudo_restricted === true || w.warranty_result === 'PROCEDENTE'
    || ['LAUDO_EMITIDO_PROCEDENTE', 'TROCA_AUTORIZADA', 'CREDITO_GERADO'].includes(w.status);
  if (procedente) {
    for (const key of Object.keys(safe)) {
      const normalized = key.toLowerCase();
      if (['technical_opinion', 'engineering_diagnosis', 'root_cause', 'bench_notes', 'laudo_html', 'laudo_url'].includes(key)
        || normalized.includes('diagnos') || normalized.includes('bench')
        || normalized.includes('laudo') || normalized.includes('photo') || normalized.includes('video')) {
        delete safe[key];
      }
    }
  }
  return safe;
}

// 1. LISTAR GARANTIAS DO FORNECEDOR LOGADO
fornecedorRouter.get('/warranties', authorizeRoles('FORNECEDOR', 'ADMIN'), (req, res) => {
  const supplierId = req.user.supplier_id;
  const list = req.user.role === 'ADMIN' ? db.find('warranties') : db.find('warranties', w => w.supplier_id === supplierId);

  const enhanced = list.map(w => {
    const carrier = w.carrier_id ? db.findById('carriers', w.carrier_id) : null;
    const sla = calculateSla(w.physical_receipt_date, w.laudo_date);
    const safe = sanitizeFornecedorWarranty(w);
    return {
      ...safe,
      carrier_name: safe.carrier_name || (carrier ? carrier.name : null),
      sla
    };
  });

  return res.json({
    total: enhanced.length,
    warranties: enhanced
  });
});

// 2. DETALHES DE UMA GARANTIA
fornecedorRouter.get('/warranties/:id', authorizeRoles('FORNECEDOR', 'ADMIN'), (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w || (req.user.role === 'FORNECEDOR' && w.supplier_id !== req.user.supplier_id)) {
    return res.status(404).json({ error: 'Garantia não encontrada' });
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  const carrier = w.carrier_id ? db.findById('carriers', w.carrier_id) : null;
  const sla = calculateSla(w.physical_receipt_date, w.laudo_date);
  const safe = sanitizeFornecedorWarranty(w);
  const warObj = {
    ...safe,
    carrier_name: safe.carrier_name || (carrier ? carrier.name : null)
  };

  return res.json({ warranty: warObj, supplier, carrier, sla });
});

// 3. CRIAR NOVA GARANTIA (CAMPOS DA SOLICITAÇÃO)
fornecedorRouter.post('/warranties', authorizeRoles('FORNECEDOR', 'ADMIN'), (req, res) => {
  const supplierId = req.user.supplier_id;
  const supplier = db.findById('suppliers', supplierId);
  if (!supplier) {
    return res.status(400).json({ error: 'Fornecedor não vinculado ao usuário' });
  }

  const {
    product_line, // 'TURBOS' ou 'THERMAL'
    product_type, // 'TURBO_NOVO', 'TURBO_REMAN', 'CONJUNTO_CENTRAL', 'EMBREAGEM_VISCOSA', 'VENTILADOR'
    part_number,
    serial_number,
    applicant_name,
    customer_name,
    customer_cnpj,
    workshop_name,
    sales_invoice_number,
    sales_invoice_date,
    purchase_invoice_number,
    purchase_invoice_date,
    installation_date,
    initial_km,
    removal_date,
    final_km,
    vehicle_brand,
    vehicle_model,
    vehicle_application,
    vehicle_engine,
    vehicle_year,
    claimed_defect_code,
    claimed_defect_description,
    claimed_notes
  } = req.body;

  const effectiveSalesInvoice = sales_invoice_number ? String(sales_invoice_number).trim() : (purchase_invoice_number ? String(purchase_invoice_number).trim() : '');
  const isThermal = (product_line || '').toUpperCase() === 'THERMAL';
  const effectiveSerialNumber = (serial_number && String(serial_number).trim())
    ? String(serial_number).trim()
    : (isThermal ? 'N/A' : '');

  // Validação dos campos essenciais da planilha de campo (ALT-02: Thermal não exige Número de Série)
  if (!part_number || (!isThermal && !effectiveSerialNumber) || !customer_name || !purchase_invoice_number || !effectiveSalesInvoice) {
    return res.status(400).json({
      error: 'Preencha todos os campos obrigatórios da solicitação (P/N, S/N, Cliente, NFs de compra e venda).'
    });
  }

  if (req.body.disassembly_acknowledged !== true || !String(req.body.disassembly_acknowledged_by || '').trim()) {
    return res.status(400).json({ error: 'Confirme a ciência de desmontagem e informe o nome do responsável.' });
  }

  // Repetições do mesmo envio retornam o protocolo original, inclusive fora da interface.
  {
    const nowMs = Date.now();
    const recentDup = db.findOne('warranties', w =>
      w.supplier_id === supplierId &&
      (req.body.idempotency_key
        ? w.idempotency_key === req.body.idempotency_key
        : (w.part_number === part_number &&
          w.serial_number === effectiveSerialNumber &&
          w.purchase_invoice_number === purchase_invoice_number &&
          w.customer_cnpj === (customer_cnpj || '') &&
          w.claimed_notes === (claimed_notes || ''))) &&
      w.created_at &&
      (nowMs - new Date(w.created_at).getTime() < 10000)
    );
    if (recentDup) {
      return res.status(200).json({
        message: 'Solicitação de garantia registrada com sucesso!',
        protocol: recentDup.protocol,
        warranty: sanitizeFornecedorWarranty(recentDup),
        deduplicated: true
      });
    }
  }

  const initKm = Number(initial_km) || 0;
  const endKm = Number(final_km) || 0;
  const totalKm = req.body.total_km !== undefined && req.body.total_km !== null && req.body.total_km !== ''
    ? Number(req.body.total_km)
    : (endKm >= initKm && initKm > 0 ? endKm - initKm : endKm || 0);
  const inputPhotos = Array.isArray(req.body.photos) ? req.body.photos : [];
  const inputVideos = Array.isArray(req.body.videos)
    ? req.body.videos
    : (req.body.video_url ? [req.body.video_url] : []);
  const videoUrl = req.body.video_url || inputVideos[0] || null;

  const seq = db.getNextWarrantySequence ? db.getNextWarrantySequence() : db.count('warranties') + 1;
  const protocol = `BW-${new Date().getFullYear()}-${String(seq).padStart(4, '0')}`;
  const id = `war_${crypto.randomUUID()}`;

  const newWarranty = {
    id,
    protocol,
    idempotency_key: req.body.idempotency_key || null,
    fiscal_flow_version: 2,
    supplier_id: supplierId,
    carrier_id: supplier.default_carrier_id || null,
    reverse_logistics_type: req.user.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA',
    status: 'AGUARDANDO_TRIAGEM',
    compensation_preference: req.body.compensation_preference || 'TROCA',
    video_url: videoUrl,
    video_thumbnail_url: req.body.video_thumbnail_url || null,
    videos: inputVideos,
    photo_rejection_reason: null,
    photo_rejection_date: null,
    carrier_name: null,
    shipping_date: null,
    shipping_notes: null,
    photos: inputPhotos,
    photo_1_url: inputPhotos[0] || null,
    photo_2_url: inputPhotos[1] || null,
    photo_3_url: inputPhotos[2] || null,
    photo_4_url: inputPhotos[3] || null,
    photo_5_url: inputPhotos[4] || null,
    photo_6_url: inputPhotos[5] || null,
    product_line: product_line || 'TURBOS',
    product_type: product_type || 'TURBO_NOVO',
    part_number,
    serial_number: effectiveSerialNumber,
    applicant_name: applicant_name || supplier.contact_name,
    disassembly_acknowledged: true,
    disassembly_acknowledged_by: String(req.body.disassembly_acknowledged_by).trim(),
    disassembly_acknowledged_at: new Date().toISOString(),
    customer_name,
    customer_cnpj: customer_cnpj || '',
    workshop_name: workshop_name ? String(workshop_name).trim() : null,
    sales_invoice_number: effectiveSalesInvoice,
    sales_invoice_date: sales_invoice_date || new Date().toISOString().split('T')[0],
    purchase_invoice_number,
    purchase_invoice_date: purchase_invoice_date || new Date().toISOString().split('T')[0],
    installation_date: installation_date || '',
    initial_km: req.body.initial_km !== undefined && req.body.initial_km !== null ? Number(req.body.initial_km) : initKm,
    removal_date: removal_date || '',
    final_km: req.body.final_km !== undefined && req.body.final_km !== null ? Number(req.body.final_km) : (endKm || totalKm),
    total_km: req.body.total_km !== undefined && req.body.total_km !== null ? Number(req.body.total_km) : totalKm,
    vehicle_brand: vehicle_brand !== undefined && vehicle_brand !== null ? String(vehicle_brand).trim() : '',
    vehicle_model: vehicle_model !== undefined && vehicle_model !== null ? String(vehicle_model).trim() : '',
    vehicle_application: vehicle_application !== undefined && vehicle_application !== null ? String(vehicle_application).trim() : '',
    vehicle_engine: vehicle_engine !== undefined && vehicle_engine !== null ? String(vehicle_engine).trim() : '',
    vehicle_year: (vehicle_year !== undefined && vehicle_year !== null && vehicle_year !== '') ? Number(vehicle_year) : null,
    claimed_defect_code: claimed_defect_code ? String(claimed_defect_code).trim() : 'FA',
    claimed_defect_description: claimed_defect_description ? String(claimed_defect_description).trim() : ((db.findOne('defect_codes', c => c.code === (claimed_defect_code || 'FA') && c.category === 'RECLAMADO')?.description) || 'Excesso de folga axial'),
    claimed_notes: claimed_notes ? String(claimed_notes).trim() : '',
    delivery_stage: null,
    delivery_carrier_id: null,
    delivery_carrier_name: null,
    delivery_tracking_code: null,
    delivery_invoice_number: null,
    delivery_dispatched_at: null,
    delivery_estimated_date: null,
    delivery_delivered_at: null,
    delivery_notes: null,
    delivery_history: [],
    warranty_invoice_number: null,
    warranty_invoice_date: null,
    warranty_invoice_cfop: null,
    warranty_invoice_recipient_cnpj: null,
    warranty_invoice_items_count: null,
    warranty_invoice_unit_price: null,
    warranty_invoice_key: null,
    warranty_invoice_url: null,
    fiscal_validation_status: null,
    fiscal_validation_errors: null,
    fiscal_validated_at: null,
    pickup_scheduled_date: null,
    pickup_confirmed_date: null,
    pickup_receipt_url: null,
    tracking_code: null,
    delivered_itatiba_date: null,
    delivered_itatiba_receipt_url: null,
    physical_receipt_date: null,
    physical_receipt_by: null,
    sla_target_date: null,
    technical_analyst_name: null,
    technical_analyst_id: null,
    diagnostic_code: null,
    diagnostic_description: null,
    technical_opinion: null,
    additional_comments: null,
    warranty_result: null,
    laudo_date: null,
    laudo_html: null,
    rejection_reason: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  db.insert('warranties', newWarranty);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'SOLICITACAO_CRIADA',
    details: `Garantia criada pelo fornecedor ${supplier.trade_name} com protocolo ${protocol}.`,
    created_at: new Date().toISOString()
  });

  return res.status(201).json({
    message: 'Solicitação de garantia registrada com sucesso!',
    protocol,
    warranty: sanitizeFornecedorWarranty(newWarranty)
  });
});

// 4. UPLOAD E VINCULAÇÃO DE NOTA FISCAL DE REMESSA (COM PRÉ-VALIDAÇÃO FISCAL)
const handleUploadNf = (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w || (req.user.role === 'FORNECEDOR' && w.supplier_id !== req.user.supplier_id)) {
    return res.status(404).json({ error: 'Garantia não encontrada' });
  }

  if (w.fiscal_flow_version === 2 && w.invoice_preview_status !== 'APROVADA') {
    return res.status(409).json({ error: 'A prévia da NF deve ser aprovada antes do envio da NF oficial.' });
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  const {
    warranty_invoice_number,
    warranty_invoice_date,
    warranty_invoice_cfop,
    warranty_invoice_recipient_cnpj,
    warranty_invoice_items_count,
    warranty_invoice_unit_price,
    warranty_invoice_key,
    warranty_invoice_url,
    warranty_invoice_xml_url,
    purchase_invoice_number,
    purchase_invoice_date
  } = req.body;

  if (w.fiscal_flow_version === 2) {
    if (!String(warranty_invoice_number || '').trim() || !/^\d{44}$/.test(String(warranty_invoice_key || '').trim())) {
      return res.status(400).json({ error: 'Informe o número da NF e a chave de acesso de 44 dígitos.' });
    }
    if (!warranty_invoice_url || !warranty_invoice_xml_url) {
      return res.status(400).json({ error: 'Anexe o PDF/DANFE e o XML da NF oficial.' });
    }
    if (Number(warranty_invoice_items_count) !== 1 || !(Number(warranty_invoice_unit_price) > 0)) {
      return res.status(400).json({ error: 'A NF deve conter uma peça e valor unitário positivo.' });
    }
  }

  const effectivePurchaseNumber = purchase_invoice_number || w.purchase_invoice_number || String(warranty_invoice_number || 'NF-ORIG');
  const effectivePurchaseDate = purchase_invoice_date || w.purchase_invoice_date || w.sales_invoice_date || new Date().toISOString().split('T')[0];

  // Pré-validação fiscal automatizada com diretrizes fiscais
  const validation = validateFiscalInvoice({
    supplierState: supplier ? supplier.state : (w.customer_state || 'SP'),
    invoiceRecipientCnpj: warranty_invoice_recipient_cnpj,
    cfop: warranty_invoice_cfop,
    itemsCount: warranty_invoice_items_count,
    purchaseInvoiceNumber: effectivePurchaseNumber,
    purchaseInvoiceDate: effectivePurchaseDate,
    productType: w.product_type,
    claimedDate: warranty_invoice_date
  });

  const isPortalPending = w.fiscal_flow_version === 2 || req.body.status === 'NF_PENDENTE';
  const finalStatus = isPortalPending
    ? 'NF_PENDENTE'
    : (validation.valid ? (req.body.status || 'NF_APROVADA') : 'NF_REPROVADA');

  const updates = {
    warranty_invoice_number,
    warranty_invoice_date: warranty_invoice_date || new Date().toISOString().split('T')[0],
    warranty_invoice_cfop,
    warranty_invoice_recipient_cnpj,
    warranty_invoice_items_count: Number(warranty_invoice_items_count) || 1,
    warranty_invoice_unit_price: Number(warranty_invoice_unit_price) || 0,
    warranty_invoice_key: warranty_invoice_key || '',
    warranty_invoice_url: warranty_invoice_url || null,
    warranty_invoice_xml_url: warranty_invoice_xml_url || null,
    purchase_invoice_number: effectivePurchaseNumber,
    purchase_invoice_date: effectivePurchaseDate,
    compensation_preference: req.body.compensation_preference || w.compensation_preference || 'TROCA',
    status: finalStatus
  };

  const {
    carrier_name,
    tracking_code,
    shipping_date,
    dispatch_date,
    shipping_notes,
    despachar_direto
  } = req.body;

  if (carrier_name) updates.carrier_name = String(carrier_name).trim();
  if (tracking_code) updates.tracking_code = String(tracking_code).trim();
  if (shipping_date || dispatch_date) updates.shipping_date = shipping_date || dispatch_date;
  if (shipping_notes) updates.shipping_notes = String(shipping_notes).trim();

  if (w.fiscal_flow_version !== 2 && (despachar_direto || (carrier_name && tracking_code))) {
    const shipDate = shipping_date || dispatch_date || new Date().toISOString();
    updates.status = 'EM_TRANSITO';
    updates.pickup_confirmed_date = shipDate;
    updates.shipping_date = shipDate;
  }

  if (isPortalPending) {
    updates.fiscal_validation_status = validation.valid ? 'PRE_VALIDADO' : 'PENDENTE_ANALISE';
    updates.fiscal_validation_errors = validation.valid ? null : JSON.stringify(validation.errors);
    updates.fiscal_validated_at = null;
    updates.rejection_reason = null;
  } else {
    updates.fiscal_validation_status = validation.valid ? 'APROVADO' : 'REPROVADO';
    updates.fiscal_validation_errors = validation.valid ? null : JSON.stringify(validation.errors);
    updates.fiscal_validated_at = new Date().toISOString();
  }

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);
  if (updates.invoice_preview_url) db.insert('file_records', { id: `file_${crypto.randomUUID()}`, warranty_id: w.id, purpose: 'PREVIA_NF', filename: String(updates.invoice_preview_url).split('/').pop(), owner_supplier_id: w.supplier_id, owner_carrier_id: w.carrier_id || null, created_by: req.user.id, created_at: now });

  if (isPortalPending) {
    db.insert('audit_logs', {
      id: `log_${crypto.randomUUID()}`,
      warranty_id: w.id,
      user_id: req.user.id,
      user_name: req.user.name,
      action: 'NF_VINCULADA_AGUARDANDO_AUDITORIA',
      details: `NF ${warranty_invoice_number} enviada pelo distribuidor. Aguardando validação fiscal da Qualidade.`,
      created_at: new Date().toISOString()
    });
  } else {
    db.insert('audit_logs', {
      id: `log_${crypto.randomUUID()}`,
      warranty_id: w.id,
      user_id: req.user.id,
      user_name: req.user.name,
      action: validation.valid ? 'NF_VALIDADA_SUCESSO' : 'NF_REPROVADA_FISCAL',
      details: validation.valid
        ? `NF ${warranty_invoice_number} em conformidade com as diretrizes fiscais.`
        : `Erros fiscais: ${validation.errors.join(' | ')}`,
      created_at: new Date().toISOString()
    });
  }

  return res.json({
    message: isPortalPending
      ? 'Nota Fiscal vinculada com sucesso! Aguardando auditoria fiscal da BorgWarner.'
      : (validation.valid ? 'Nota Fiscal aprovada com sucesso nas diretrizes fiscais!' : 'Nota Fiscal apresentou inconformidades fiscais.'),
    validation,
    warranty: sanitizeFornecedorWarranty(updated)
  });
};

fornecedorRouter.post('/warranties/:id/upload-nf', authorizeRoles('FORNECEDOR', 'ANALISTA_QUALIDADE', 'ADMIN'), handleUploadNf);
fornecedorRouter.post('/warranties/:id/vincular-nf', authorizeRoles('FORNECEDOR', 'ANALISTA_QUALIDADE', 'ADMIN'), handleUploadNf);

// 4.0 UPLOAD DA PRÉVIA DA NOTA FISCAL (1ª ETAPA FISCAL — VALIDAÇÃO DE IMPOSTOS NO SAP)
const handleUploadPreviaNf = (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w || (req.user.role === 'FORNECEDOR' && w.supplier_id !== req.user.supplier_id)) {
    return res.status(404).json({ error: 'Garantia não encontrada' });
  }

  const total = Number(req.body.invoice_preview_total_value);
  const taxes = Number(req.body.invoice_preview_total_taxes);
  const ipi = Number(req.body.invoice_preview_ipi_value);
  const icms = Number(req.body.invoice_preview_icms_value);
  if (w.fiscal_flow_version === 2 && (!req.body.invoice_preview_url ||
      ['invoice_preview_total_value', 'invoice_preview_total_taxes', 'invoice_preview_ipi_value', 'invoice_preview_icms_value']
        .some(field => req.body[field] === undefined || req.body[field] === null || req.body[field] === '') ||
      !Number.isFinite(total) || total <= 0 ||
      ![taxes, ipi, icms].every(value => Number.isFinite(value) && value >= 0))) {
    return res.status(400).json({ error: 'Anexe a prévia e informe total, impostos, IPI e ICMS com valores válidos.' });
  }

  const now = new Date().toISOString();
  const updates = {
    invoice_preview_url: req.body.invoice_preview_url || null,
    invoice_preview_total_value: Number(req.body.invoice_preview_total_value) || 0,
    invoice_preview_total_taxes: Number(req.body.invoice_preview_total_taxes) || 0,
    invoice_preview_ipi_value: Number(req.body.invoice_preview_ipi_value) || 0,
    invoice_preview_icms_value: Number(req.body.invoice_preview_icms_value) || 0,
    invoice_preview_notes: req.body.notes || req.body.invoice_preview_notes || null,
    invoice_preview_status: 'PENDENTE',
    invoice_preview_submitted_at: now,
    status: 'PREVIA_NF_PENDENTE'
  };

  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);
  for (const [url, purpose] of [[updates.warranty_invoice_url, 'NF_REMESSA_PDF'], [updates.warranty_invoice_xml_url, 'NF_REMESSA_XML']]) {
    if (url) db.insert('file_records', { id: `file_${crypto.randomUUID()}`, warranty_id: w.id, purpose, filename: String(url).split('/').pop(), owner_supplier_id: w.supplier_id, owner_carrier_id: w.carrier_id || null, created_by: req.user.id, created_at: new Date().toISOString() });
  }

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'PREVIA_NF_ENVIADA',
    details: `Prévia da NF enviada pelo distribuidor para validação no SAP (Total: R$ ${updates.invoice_preview_total_value.toFixed(2)} | Impostos: R$ ${updates.invoice_preview_total_taxes.toFixed(2)} | IPI: R$ ${updates.invoice_preview_ipi_value.toFixed(2)} | ICMS: R$ ${updates.invoice_preview_icms_value.toFixed(2)}).`,
    created_at: now
  });

  return res.json({
    message: 'Prévia da Nota Fiscal enviada com sucesso! Aguardando validação de impostos no SAP pela BorgWarner.',
    warranty: sanitizeFornecedorWarranty(updated)
  });
};

fornecedorRouter.post('/warranties/:id/upload-previa-nf', authorizeRoles('FORNECEDOR', 'ANALISTA_QUALIDADE', 'ADMIN'), handleUploadPreviaNf);
fornecedorRouter.post('/warranties/:id/previa-nf', authorizeRoles('FORNECEDOR', 'ANALISTA_QUALIDADE', 'ADMIN'), handleUploadPreviaNf);

// 4.1 DESPACHO / ENVIO DE PEÇA PELO DISTRIBUIDOR (LOGÍSTICA REVERSA)
const handleEnviarPecaDistribuidor = (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w || (req.user.role === 'FORNECEDOR' && w.supplier_id !== req.user.supplier_id)) {
    return res.status(404).json({ error: 'Garantia não encontrada' });
  }
  if (w.fiscal_flow_version === 2 && w.status !== 'NF_APROVADA') {
    return res.status(409).json({ error: 'O envio físico exige aprovação da NF oficial pela Qualidade.' });
  }

  const { shipping_date, dispatch_date, send_date, carrier_name, carrier, tracking_code, tracking, shipping_notes, notes } = req.body;
  const shipDate = shipping_date || dispatch_date || send_date;
  const carrierVal = String(carrier_name || carrier || '').trim();
  const trackingVal = String(tracking_code || tracking || '').trim();
  if (!shipDate || !Number.isFinite(new Date(shipDate).getTime()) || !carrierVal || !trackingVal) {
    return res.status(400).json({ error: 'Informe data de envio, transportadora ou modo de envio e rastreamento reais.' });
  }
  const supplier = db.findById('suppliers', w.supplier_id);

  const updates = {
    status: 'EM_TRANSITO',
    pickup_confirmed_date: shipDate,
    shipping_date: shipDate,
    carrier_name: carrierVal,
    tracking_code: trackingVal,
    shipping_notes: shipping_notes || notes || w.shipping_notes || null
  };

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'CARGA_DESPACHADA_DISTRIBUIDOR',
    details: `Peça enviada pelo distribuidor via ${updates.carrier_name}. Rastreio: ${updates.tracking_code}. Data de envio: ${shipDate}`,
    created_at: new Date().toISOString()
  });

  return res.json({
    message: 'Peça despachada com sucesso! Garantia em trânsito para Itatiba.',
    warranty: sanitizeFornecedorWarranty(updated)
  });
};

fornecedorRouter.post('/warranties/:id/despachar', authorizeRoles('FORNECEDOR', 'ADMIN'), handleEnviarPecaDistribuidor);
fornecedorRouter.post('/warranties/:id/enviar-peca', authorizeRoles('FORNECEDOR', 'ADMIN'), handleEnviarPecaDistribuidor);
fornecedorRouter.post('/warranties/:id/enviar', authorizeRoles('FORNECEDOR', 'ADMIN'), handleEnviarPecaDistribuidor);

// 4.2 REENVIO DE EVIDÊNCIAS (FOTOS E VÍDEOS) APÓS RECUSA NA TRIAGEM
const handleReenviarFotos = (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w || (req.user.role === 'FORNECEDOR' && w.supplier_id !== req.user.supplier_id)) {
    return res.status(404).json({ error: 'Garantia não encontrada' });
  }

  const { photos, video_url, videos } = req.body;
  const newPhotos = Array.isArray(photos) ? photos : [];
  const newVideoUrl = video_url || (Array.isArray(videos) && videos[0]) || null;

  if (newPhotos.length === 0 && !newVideoUrl) {
    return res.status(400).json({ error: 'Envie ao menos uma foto ou vídeo para reenvio.' });
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  const updates = {
    status: 'AGUARDANDO_TRIAGEM',
    photo_rejection_reason: null,
    photo_rejection_date: null
  };

  if (newPhotos.length > 0) {
    updates.photos = newPhotos;
    for (let i = 0; i < 6; i++) {
      updates[`photo_${i + 1}_url`] = newPhotos[i] || null;
    }
  }

  if (newVideoUrl) {
    updates.video_url = newVideoUrl;
    updates.videos = Array.isArray(videos) && videos.length > 0 ? videos : [newVideoUrl];
  }

  if (req.body.video_thumbnail_url) {
    updates.video_thumbnail_url = req.body.video_thumbnail_url;
  }

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'FOTOS_REENVIADAS_DISTRIBUIDOR',
    details: `Novas evidências técnicas anexadas pelo distribuidor. Retornado para triagem.`,
    created_at: new Date().toISOString()
  });

  return res.json({
    message: 'Evidências reenviadas com sucesso! Garantia retornou para a fila de triagem.',
    warranty: sanitizeFornecedorWarranty(updated)
  });
};

fornecedorRouter.post('/warranties/:id/reenviar-fotos', authorizeRoles('FORNECEDOR', 'ADMIN'), handleReenviarFotos);
fornecedorRouter.post('/warranties/:id/reenviar-evidencias', authorizeRoles('FORNECEDOR', 'ADMIN'), handleReenviarFotos);

// 4.3 ATUALIZAR DADOS DA GARANTIA
fornecedorRouter.put('/warranties/:id', authorizeRoles('FORNECEDOR', 'ADMIN'), (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w || (req.user.role === 'FORNECEDOR' && w.supplier_id !== req.user.supplier_id)) {
    return res.status(404).json({ error: 'Garantia não encontrada' });
  }

  const updates = { ...req.body, updated_at: new Date().toISOString() };
  if (req.body.video_thumbnail_url !== undefined) {
    updates.video_thumbnail_url = req.body.video_thumbnail_url;
  }
  if (req.body.video_url !== undefined) {
    updates.video_url = req.body.video_url;
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  return res.json({
    message: 'Garantia atualizada com sucesso',
    warranty: sanitizeFornecedorWarranty(updated)
  });
});

// 5. LISTAR CÓDIGOS DE FALHA DA CATEGORIA RECLAMADO (DINÂMICO COM SUPORTE A FILTRO POR PRODUCT_LINE)
const handleGetDefectCodes = (req, res) => {
  const line = req.query.product_line || req.query.line;
  const codes = db.find('defect_codes', c => {
    if (c.category !== 'RECLAMADO') return false;
    if (line && c.product_line !== line && c.product_line !== 'AMBOS') return false;
    return true;
  });
  return res.json({ total: codes.length, codes });
};

fornecedorRouter.get('/defect-codes', handleGetDefectCodes);
fornecedorRouter.get('/catalog/defect-codes', handleGetDefectCodes);

// 6. LISTAR CATÁLOGO OFICIAL DE APLICAÇÕES VEICULARES
const VEHICLE_APPLICATIONS = [
  'Transporte Rodoviário de Cargas (Geral / Graneleiro / Fracionado)',
  'Transporte Rodoviário Rodotrem / Longa Distância',
  'Distribuição Urbana e Regional',
  'Transporte de Passageiros / Ônibus Urbano',
  'Transporte Rodoviário de Passageiros (Ônibus Rodoviário)',
  'Canavieiro e Agroindustrial Pesado',
  'Agrícola (Tratores / Colheitadeiras / Pulverizadores)',
  'Construção Civil e Mineração (Fora de Estrada / Earthmoving)',
  'Comercial Leve / Utilitário (Vans / Furgões / Pick-ups)',
  'Gerador de Energia / Industrial Estacionário',
  'Marítimo (Embarcações / Motores Náuticos)'
];

fornecedorRouter.get('/vehicle-applications', (req, res) => {
  return res.json({
    total: VEHICLE_APPLICATIONS.length,
    applications: VEHICLE_APPLICATIONS
  });
});

