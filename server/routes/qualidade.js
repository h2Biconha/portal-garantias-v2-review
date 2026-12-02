import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { validateFiscalInvoice } from '../services/fiscalValidator.js';
import { calculateSla } from '../services/slaCalculator.js';
import { generateLaudoHtml } from '../services/laudoGenerator.js';
import { CONFIG } from '../config.js';
import { findDiagnosticCode } from '../db/defectCatalog.js';

export const qualidadeRouter = express.Router();
qualidadeRouter.use(authenticate, authorizeRoles('ANALISTA_QUALIDADE', 'RECEBIMENTO_DOCAS', 'ADMIN'));
qualidadeRouter.use((req, res, next) => {
  if (req.user.role !== 'RECEBIMENTO_DOCAS') return next();
  if (req.method === 'GET' && req.path === '/docas-queue') return next();
  if (req.method === 'POST' && /^\/warranties\/[^/]+\/(recebimento-fisico|receber-fisicamente)$/.test(req.path)) return next();
  if (req.method === 'POST' && /^\/warranties\/[^/]+\/codigos-sap-entrada$/.test(req.path)) return next();
  return res.status(403).json({ error: 'Perfil da portaria restrito à conferência de recebimento.' });
});

const pendingAtDocas = new Set(['NF_APROVADA','COLETA_AGENDADA','COLETADO','EM_TRANSITO','ENTREGUE_ITATIBA']);
function docasView(w) {
  return Object.fromEntries(['id','protocol','status','customer_name','part_number','warranty_invoice_number','sap_inbound_order_number','sap_inbound_delivery_number','sap_inbound_billing_doc','physical_receipt_date'].map(key => [key,w[key] ?? null]));
}
qualidadeRouter.get('/docas-queue', (_req, res) => {
  const warranties = db.find('warranties', w => pendingAtDocas.has(w.status) && !w.physical_receipt_date).map(docasView);
  return res.json({ warranties, total: warranties.length });
});

// 0. EXPORTAÇÃO COMPLETA DE DADOS BRUTOS EM CSV/EXCEL PARA POWER BI (ALT-12)
qualidadeRouter.get('/warranties/export', (req, res) => {
  const warranties = db.find('warranties') || [];

  const toIsoDate = (val) => {
    if (!val) return '';
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
    const d = new Date(str);
    return isNaN(d.getTime()) ? str.replace(/;/g, ' ') : d.toISOString().split('T')[0];
  };

  const cleanStr = (val) => {
    if (val === undefined || val === null) return '';
    return String(val).replace(/[\r\n;]+/g, ' ').trim();
  };

  const fmtNum = (val) => {
    const n = Number(val || 0);
    return isNaN(n) ? '0,00' : n.toFixed(2).replace('.', ',');
  };

  const header = [
    'Protocolo',
    'Status',
    'Data_Abertura',
    'Linha_Produto',
    'Tipo_Produto',
    'Part_Number',
    'Numero_Serie',
    'Distribuidor',
    'CNPJ_Distribuidor',
    'UF',
    'Solicitante',
    'NF_Compra',
    'Data_NF_Compra',
    'NF_Venda',
    'Data_NF_Venda',
    'Previa_Status',
    'Previa_Valor_Total',
    'Previa_Total_Impostos',
    'Previa_IPI',
    'Previa_ICMS',
    'NF_Remessa',
    'Data_NF_Remessa',
    'CFOP',
    'Valor_Unitario_NF',
    'SAP_Pedido_Entrada',
    'SAP_Delivery_Entrada',
    'SAP_Doc_Faturamento_Entrada',
    'Data_Recebimento_Docas',
    'SLA_Dias_Restantes',
    'SLA_Status',
    'Codigo_Defeito_Reclamado',
    'Descricao_Defeito_Reclamado',
    'Codigo_Diagnostico_Engenharia',
    'Descricao_Diagnostico_Engenharia',
    'Resultado_Laudo',
    'Data_Laudo',
    'SAP_Pedido_Retorno',
    'SAP_Delivery_Retorno',
    'NF_Retorno_Saida',
    'Data_NF_Retorno',
    'Transportadora_Retorno'
  ].join(';');

  const rows = warranties.map(w => {
    const supplier = db.findById('suppliers', w.supplier_id) || {};
    const sla = calculateSla(w.physical_receipt_date, w.laudo_date);
    const retCarrier = w.delivery_carrier_name || w.return_carrier_name || w.carrier_name || '';

    return [
      cleanStr(w.protocol),
      cleanStr(w.status),
      toIsoDate(w.created_at),
      cleanStr(w.product_line || 'TURBOS'),
      cleanStr(w.product_type || ''),
      cleanStr(w.part_number),
      cleanStr(w.serial_number || 'N/A'),
      cleanStr(supplier.company_name || supplier.trade_name || w.customer_name),
      cleanStr(supplier.cnpj || w.customer_cnpj),
      cleanStr(supplier.state || w.customer_state || 'SP'),
      cleanStr(w.applicant_name),
      cleanStr(w.purchase_invoice_number),
      toIsoDate(w.purchase_invoice_date),
      cleanStr(w.sales_invoice_number),
      toIsoDate(w.sales_invoice_date),
      cleanStr(w.invoice_preview_status || ''),
      fmtNum(w.invoice_preview_total_value),
      fmtNum(w.invoice_preview_total_taxes),
      fmtNum(w.invoice_preview_ipi_value),
      fmtNum(w.invoice_preview_icms_value),
      cleanStr(w.warranty_invoice_number),
      toIsoDate(w.warranty_invoice_date),
      cleanStr(w.warranty_invoice_cfop),
      fmtNum(w.warranty_invoice_unit_price),
      cleanStr(w.sap_inbound_order_number),
      cleanStr(w.sap_inbound_delivery_number),
      cleanStr(w.sap_inbound_billing_doc),
      toIsoDate(w.physical_receipt_date),
      cleanStr(sla.daysRemaining !== null && sla.daysRemaining !== undefined ? sla.daysRemaining : ''),
      cleanStr(sla.status),
      cleanStr(w.claimed_defect_code),
      cleanStr(w.claimed_defect_description),
      cleanStr(w.diagnostic_code),
      cleanStr(w.diagnostic_description),
      cleanStr(w.warranty_result || ''),
      toIsoDate(w.laudo_date),
      cleanStr(w.sap_order_number),
      cleanStr(w.sap_delivery_number),
      cleanStr(w.replacement_invoice_number || w.return_invoice_number || w.delivery_invoice_number),
      toIsoDate(w.replacement_invoice_date || w.return_invoice_date),
      cleanStr(retCarrier)
    ].join(';');
  });

  const csvContent = '\uFEFF' + [header, ...rows].join('\r\n');
  const filename = `base_garantias_borgwarner_powerbi_${new Date().toISOString().split('T')[0]}.csv`;

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  return res.send(csvContent);
});

// 1. LISTAR TODAS AS GARANTIAS COM STATUS DE SLA EM TEMPO REAL
qualidadeRouter.get('/warranties', (req, res) => {
  const { status, sla_status, search } = req.query;

  let list = db.find('warranties', w => {
    if (status && w.status !== status) return false;
    if (search) {
      const q = String(search).toLowerCase().trim();
      const matchProto = Boolean(w.protocol && w.protocol.toLowerCase().includes(q));
      const matchPart = Boolean(w.part_number && w.part_number.toLowerCase().includes(q));
      const matchSerial = Boolean(w.serial_number && w.serial_number.toLowerCase().includes(q));
      const matchClient = Boolean(w.customer_name && w.customer_name.toLowerCase().includes(q));
      if (!matchProto && !matchPart && !matchSerial && !matchClient) return false;
    }
    return true;
  });

  const enhanced = list.map(w => {
    const supplier = db.findById('suppliers', w.supplier_id);
    const carrier = w.carrier_id ? db.findById('carriers', w.carrier_id) : null;
    const sla = calculateSla(w.physical_receipt_date, w.laudo_date);
    return {
      ...w,
      carrier_name: w.carrier_name || (carrier ? carrier.name : null),
      supplier,
      carrier,
      sla
    };
  });

  const filtered = sla_status
    ? enhanced.filter(item => item.sla.status === sla_status)
    : enhanced;

  return res.json({
    total: filtered.length,
    warranties: filtered
  });
});

// 1.1 LISTAR TRANSPORTADORAS CADASTRADAS (DINÂMICO)
qualidadeRouter.get('/carriers', (req, res) => {
  const carriers = db.find('carriers');
  return res.json({
    total: carriers.length,
    carriers
  });
});

// 1.2 LISTAR CÓDIGOS DE DEFEITO E DIAGNÓSTICO (DINÂMICO)
qualidadeRouter.get('/defect-codes', (req, res) => {
  const { category, product_line, line } = req.query;
  const pLine = product_line || line;
  const codes = db.find('defect_codes', c => {
    if (category && c.category !== category) return false;
    if (pLine && c.product_line !== pLine && c.product_line !== 'AMBOS') return false;
    return true;
  });
  return res.json({
    total: codes.length,
    codes,
    defect_codes: codes
  });
});

// 2. TRIAGEM VISUAL PRELIMINAR (APROVAR, REJEITAR OU SOLICITAR/RECUSAR FOTOS)
qualidadeRouter.post('/warranties/:id/triagem', (req, res) => {
  const { decision, reason, carrier_id, instructions, priority } = req.body;
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  const isApproved = decision === 'APROVAR' || decision === 'APROVADA';
  const isRejected = decision === 'REPROVAR' || decision === 'IMPROCEDENTE';
  const isRecusarFotos = decision === 'RECUSAR_FOTOS' || decision === 'SOLICITAR_FOTOS';

  const supplier = db.findById('suppliers', w.supplier_id);

  if (isRecusarFotos) {
    const justification = (reason || instructions || req.body.technical_notes || '').trim();
    if (!justification) {
      return res.status(400).json({ error: 'Justificativa técnica é obrigatória para recusa de fotos.' });
    }
    const updates = {
      status: 'FOTOS_RECUSADAS',
      photo_rejection_reason: justification,
      photo_rejection_date: new Date().toISOString(),
      triagem_decision: decision,
      triagem_notes: justification
    };
    updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
    const updated = db.update('warranties', w.id, updates);

    db.insert('audit_logs', {
      id: `log_${crypto.randomUUID()}`,
      warranty_id: w.id,
      user_id: req.user.id,
      user_name: req.user.name,
      action: 'FOTOS_RECUSADAS_TRIAGEM',
      details: `Fotos recusadas na triagem inicial. Motivo: ${justification}`,
      created_at: new Date().toISOString()
    });

    return res.json({ message: 'Fotos recusadas na triagem preliminar.', warranty: updated });
  }

  const supplierForTriagem = db.findById('suppliers', w.supplier_id);
  const supplierUser = db.findOne('users', u => u.role === 'FORNECEDOR' && u.supplier_id === w.supplier_id);
  const reverseLogistics = w.reverse_logistics_type || supplierUser?.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA';
  const assignedCarrier = carrier_id || w.carrier_id || supplierForTriagem?.default_carrier_id || null;
  if (isApproved && reverseLogistics === 'TRANSPORTADORA_RETIRA' && !assignedCarrier) {
    return res.status(400).json({ error: 'Transportadora (carrier_id) é obrigatória para aprovação da triagem.' });
  }

  let newStatus = req.body.status || (isApproved ? 'TRIAGEM_APROVADA' : 'AGUARDANDO_TRIAGEM');
  if (isRejected) newStatus = req.body.status || 'TRIAGEM_REPROVADA';

  const updates = {
    status: newStatus,
    rejection_reason: isRejected ? (reason || 'Garantia improcedente na triagem preliminar') : null,
    warranty_result: isRejected ? 'IMPROCEDENTE' : (w.warranty_result || null),
    carrier_id: isApproved ? assignedCarrier : (w.carrier_id || null),
    triagem_instructions: instructions || null,
    triagem_priority: priority || 'NORMAL',
    triagem_decision: decision,
    triagem_piece_condition: req.body.piece_condition || req.body.triagem_piece_condition || w.triagem_piece_condition || null,
    triagem_problem_type: req.body.problem_type || req.body.triagem_problem_type || w.triagem_problem_type || null,
    triagem_notes: req.body.technical_notes || instructions || (isApproved ? 'Triagem visual preliminar aprovada.' : (reason || 'Triagem preliminar reprovada.'))
  };

  if (isRejected) {
    updates.diagnostic_code = 'PQ';
    updates.diagnostic_description = reason || 'Falha identificada na triagem preliminar';
    updates.technical_opinion = reason || 'Componente reprovado na inspeção visual inicial.';
    updates.laudo_date = new Date().toISOString();
  }

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);

  const updated = db.update('warranties', w.id, updates);

  let detailsStr = isApproved
    ? `Garantia autorizada para remessa com transportadora vinculada (${updates.carrier_id}).`
    : `Rejeitada na triagem inicial. Motivo: ${reason || 'Não especificado'}`;

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: `TRIAGEM_${decision}`,
    details: detailsStr,
    created_at: new Date().toISOString()
  });

  return res.json({ message: 'Triagem processada', warranty: updated });
});

// 2.1 RECUSA DE FOTOS COM JUSTIFICATIVA OBRIGATÓRIA (ENDPOINT DEDICADO)
qualidadeRouter.post('/warranties/:id/recusar-fotos', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  const justification = (req.body.reason || req.body.technical_notes || req.body.instructions || '').trim();
  if (!justification) {
    return res.status(400).json({ error: 'Justificativa técnica é obrigatória para recusar fotos.' });
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  const now = new Date().toISOString();
  const updates = {
    status: 'FOTOS_RECUSADAS',
    photo_rejection_reason: justification,
    photo_rejection_date: now
  };

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'FOTOS_RECUSADAS_TRIAGEM',
    details: `Fotos recusadas pelo analista de qualidade. Motivo técnico: ${justification}`,
    created_at: now
  });

  return res.json({
    message: 'Fotos recusadas com sucesso. Distribuidor notificado para reenvio.',
    warranty: updated
  });
});

// 3.0 VALIDAÇÃO DA PRÉVIA DA NOTA FISCAL (1ª ETAPA FISCAL — SIMULAÇÃO SAP)
qualidadeRouter.post('/warranties/:id/validar-previa-nf', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });
  if (w.fiscal_flow_version === 2 && (w.invoice_preview_status !== 'PENDENTE' || !w.invoice_preview_url)) {
    return res.status(409).json({ error: 'Não há prévia completa pendente de validação.' });
  }

  const { decision, notes, approved, sap_inbound_order_number, sap_inbound_delivery_number, sap_inbound_billing_doc } = req.body;
  const isApproved = decision === 'APROVAR' || decision === 'APROVADA' || approved === true;

  const now = new Date().toISOString();
  const updates = {
    invoice_preview_status: isApproved ? 'APROVADA' : 'REPROVADA',
    invoice_preview_validated_at: now,
    invoice_preview_notes: notes || (isApproved ? 'Prévia da NF validada no SAP. Emitir NF Oficial no SEFAZ.' : 'Solicitada correção de impostos na prévia da NF.'),
    status: isApproved ? 'PREVIA_NF_APROVADA' : 'PREVIA_NF_REPROVADA'
  };

  if (sap_inbound_order_number !== undefined) updates.sap_inbound_order_number = sap_inbound_order_number ? String(sap_inbound_order_number).trim() : null;
  if (sap_inbound_delivery_number !== undefined) updates.sap_inbound_delivery_number = sap_inbound_delivery_number ? String(sap_inbound_delivery_number).trim() : null;
  if (sap_inbound_billing_doc !== undefined) updates.sap_inbound_billing_doc = sap_inbound_billing_doc ? String(sap_inbound_billing_doc).trim() : null;

  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: isApproved ? 'PREVIA_NF_APROVADA' : 'PREVIA_NF_REPROVADA',
    details: isApproved
      ? `Prévia da Nota Fiscal aprovada no SAP. Distribuidor autorizado a emitir a NF Oficial no SEFAZ.${notes ? ' Obs: ' + notes : ''}`
      : `Prévia da Nota Fiscal reprovada para ajuste de impostos. Motivo: ${updates.invoice_preview_notes}`,
    created_at: now
  });

  return res.json({
    message: isApproved
      ? 'Prévia da Nota Fiscal aprovada! Emissão da NF Oficial liberada para o distribuidor.'
      : 'Prévia da Nota Fiscal reprovada. Solicitação de ajuste enviada ao distribuidor.',
    warranty: updated
  });
});

// 3.0.1 ATUALIZAÇÃO DOS CÓDIGOS SAP DE ENTRADA (ALT-07: PEDIDO, DELIVERY E DOC FATURAMENTO)
qualidadeRouter.post('/warranties/:id/codigos-sap-entrada', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  const { sap_inbound_order_number, sap_inbound_delivery_number, sap_inbound_billing_doc } = req.body;
  const updates = {};
  if (sap_inbound_order_number !== undefined) updates.sap_inbound_order_number = sap_inbound_order_number ? String(sap_inbound_order_number).trim() : null;
  if (sap_inbound_delivery_number !== undefined) updates.sap_inbound_delivery_number = sap_inbound_delivery_number ? String(sap_inbound_delivery_number).trim() : null;
  if (sap_inbound_billing_doc !== undefined) updates.sap_inbound_billing_doc = sap_inbound_billing_doc ? String(sap_inbound_billing_doc).trim() : null;

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'CODIGOS_SAP_ENTRADA_REGISTRADOS',
    details: `Códigos SAP de entrada atualizados: Pedido ${updates.sap_inbound_order_number || '-'} | Delivery ${updates.sap_inbound_delivery_number || '-'} | Doc. Faturamento ${updates.sap_inbound_billing_doc || '-'}.`,
    created_at: new Date().toISOString()
  });

  return res.json({
    message: 'Códigos SAP de entrada salvos com sucesso!',
    warranty: updated
  });
});

// 3. AUDITORIA E VALIDAÇÃO FISCAL ESTREITA
qualidadeRouter.post('/warranties/:id/validar-fiscal', (req, res) => {
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });
  if (w.fiscal_flow_version === 2 && (w.invoice_preview_status !== 'APROVADA' || w.status !== 'NF_PENDENTE')) {
    return res.status(409).json({ error: 'Envie a NF oficial após a aprovação da prévia antes da validação fiscal.' });
  }

  const { decision, notes, approved, sap_inbound_order_number, sap_inbound_delivery_number, sap_inbound_billing_doc } = req.body;
  const supplier = db.findById('suppliers', w.supplier_id);
  const result = validateFiscalInvoice({
    supplierState: supplier ? supplier.state : (w.customer_state || 'SP'),
    invoiceRecipientCnpj: w.warranty_invoice_recipient_cnpj,
    cfop: w.warranty_invoice_cfop,
    itemsCount: w.warranty_invoice_items_count,
    purchaseInvoiceNumber: w.purchase_invoice_number || String(w.warranty_invoice_number || 'NF-ORIG'),
    purchaseInvoiceDate: w.purchase_invoice_date || w.sales_invoice_date || new Date().toISOString().split('T')[0],
    productType: w.product_type,
    claimedDate: w.warranty_invoice_date
  });

  let isApproved = result.valid;
  if (decision === 'APROVAR' || approved === true) isApproved = true;
  if (decision === 'REPROVAR' || approved === false) isApproved = false;
  if (w.fiscal_flow_version === 2 && isApproved && !result.valid) {
    return res.status(400).json({ error: 'A NF oficial não atende às regras fiscais.', details: result.errors });
  }

  const updates = {
    fiscal_validation_status: isApproved ? 'APROVADO' : 'REPROVADO',
    fiscal_validation_errors: isApproved ? null : JSON.stringify(result.errors.length ? result.errors : [notes || 'Reprovado pelo analista']),
    fiscal_validated_at: isApproved ? new Date().toISOString() : null,
    status: isApproved ? 'NF_APROVADA' : 'NF_REPROVADA',
    carrier_id: w.carrier_id || null,
    fiscal_notes: notes || (isApproved ? 'Nota fiscal aprovada na auditoria' : (result.errors.length ? result.errors.join(' | ') : 'Solicitada correção fiscal da NF'))
  };

  if (sap_inbound_order_number !== undefined) updates.sap_inbound_order_number = sap_inbound_order_number ? String(sap_inbound_order_number).trim() : null;
  if (sap_inbound_delivery_number !== undefined) updates.sap_inbound_delivery_number = sap_inbound_delivery_number ? String(sap_inbound_delivery_number).trim() : null;
  if (sap_inbound_billing_doc !== undefined) updates.sap_inbound_billing_doc = sap_inbound_billing_doc ? String(sap_inbound_billing_doc).trim() : null;

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: isApproved ? 'NF_VALIDADA_SUCESSO' : 'NF_REPROVADA_FISCAL',
    details: isApproved
      ? `NF de remessa aprovada na auditoria fiscal.${notes ? ' Parecer: ' + notes : ''}`
      : `NF reprovada na auditoria fiscal. Motivo: ${notes || result.errors.join(' | ')}`,
    created_at: new Date().toISOString()
  });

  return res.json({
    validation: { ...result, valid: isApproved },
    warranty: updated
  });
});

// 4. RECEBIMENTO FÍSICO NA FÁBRICA DE ITATIBA (DISPARO DO SLA DE 30 DIAS)
const handleRecebimentoFisico = (req, res) => {
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });
  if (w.physical_receipt_date) return res.status(409).json({ error: 'Recebimento já confirmado para esta garantia.' });
  if (!pendingAtDocas.has(w.status)) return res.status(409).json({ error: 'NF ainda não liberada para recebimento físico.' });

  const {
    physical_receipt_date,
    package_condition,
    condition,
    piece_condition,
    received_quantity,
    notes
  } = req.body;

  const now = physical_receipt_date ? new Date(physical_receipt_date) : new Date(NaN);
  if (!Number.isFinite(now.getTime()) || now.getTime() > Date.now()) return res.status(400).json({ error: 'Informe data e hora de recebimento válidas.' });
  if (!package_condition || !piece_condition || Number(received_quantity) !== 1) return res.status(400).json({ error: 'Informe condições observadas e recebimento de exatamente 1 peça.' });
  if (![req.body.sap_inbound_order_number || w.sap_inbound_order_number, req.body.sap_inbound_delivery_number, req.body.sap_inbound_billing_doc].every(value => String(value || '').trim())) {
    return res.status(400).json({ error: 'Pedido, Delivery e Documento de Faturamento SAP são obrigatórios.' });
  }
  const slaTarget = new Date(now.getTime() + CONFIG.RULES.SLA_DAYS_FROM_RECEIPT * 24 * 60 * 60 * 1000);

  const supplier = db.findById('suppliers', w.supplier_id);
  const updates = {
    status: 'RECEBIDO_FISICAMENTE',
    physical_receipt_date: now.toISOString(),
    physical_receipt_by: req.user.name,
    sla_target_date: slaTarget.toISOString(),
    package_condition,
    piece_condition,
    received_quantity: 1,
    physical_receipt_notes: notes || null
  };

  if (req.body.sap_inbound_order_number !== undefined) {
    updates.sap_inbound_order_number = req.body.sap_inbound_order_number ? String(req.body.sap_inbound_order_number).trim() : null;
  }
  if (req.body.sap_inbound_delivery_number !== undefined) {
    updates.sap_inbound_delivery_number = req.body.sap_inbound_delivery_number ? String(req.body.sap_inbound_delivery_number).trim() : null;
  }
  if (req.body.sap_inbound_billing_doc !== undefined) {
    updates.sap_inbound_billing_doc = req.body.sap_inbound_billing_doc ? String(req.body.sap_inbound_billing_doc).trim() : null;
  }

  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'RECEBIMENTO_FISICO_ITATIBA',
    details: `Peça recebida fisicamente na planta de Itatiba/SP. Condição: ${updates.package_condition}. Contagem regressiva de SLA de 30 dias iniciada. Limite: ${slaTarget.toLocaleDateString('pt-BR')}${notes ? ' Obs: ' + notes : ''}`,
    created_at: now.toISOString()
  });

  const sla = calculateSla(updates.physical_receipt_date);

  return res.json({
    message: 'Peça recebida fisicamente na fábrica de Itatiba. SLA de 30 dias iniciado!',
    sla,
    warranty: req.user.role === 'RECEBIMENTO_DOCAS' ? docasView(updated) : updated
  });
};

qualidadeRouter.post('/warranties/:id/recebimento-fisico', handleRecebimentoFisico);
qualidadeRouter.post('/warranties/:id/receber-fisicamente', handleRecebimentoFisico);

// 5. REGISTRO DE BANCADA TÉCNICA E UPLOAD DE 6 FOTOS TÉCNICAS
qualidadeRouter.post('/warranties/:id/bancada-analise', (req, res) => {
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  const {
    diagnostic_code,
    diagnostic_description,
    technical_opinion,
    additional_comments,
    warranty_result,
    result,
    decision,
    photos // Array com até 6 fotos com { url, caption }
  } = req.body;

  const finalResult = warranty_result || result || decision;
  const isDecisionProvided = ['PROCEDENTE', 'IMPROCEDENTE'].includes(finalResult);

  const updates = {
    status: isDecisionProvided
      ? (finalResult === 'PROCEDENTE' ? 'LAUDO_EMITIDO_PROCEDENTE' : 'LAUDO_EMITIDO_IMPROCEDENTE')
      : (['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'CREDITO_GERADO'].includes(w.status) ? w.status : 'EM_ANALISE_TECNICA'),
    technical_analyst_name: req.user.name,
    technical_analyst_id: req.user.id,
    technical_analyst_title: req.user.title || 'Analista de Qualidade',
    technical_analyst_signature: req.user.signature || `${req.user.name} - Analista de Qualidade BorgWarner`,
    diagnostic_code: diagnostic_code || w.diagnostic_code || null,
    diagnostic_description: diagnostic_description || w.diagnostic_description || null,
    technical_opinion: technical_opinion !== undefined ? technical_opinion : (w.technical_opinion || ''),
    additional_comments: additional_comments !== undefined ? additional_comments : (w.additional_comments || ''),
    customer_recommendations: req.body.customer_recommendations !== undefined ? req.body.customer_recommendations : (w.customer_recommendations || '')
  };

  if (isDecisionProvided) {
    updates.warranty_result = finalResult;
    updates.is_laudo_restricted = finalResult === 'PROCEDENTE';
    updates.laudo_date = w.laudo_date || new Date().toISOString();
    updates.laudo_signed_at = updates.laudo_date;
  }

  if (diagnostic_code) {
    updates.diagnosed_defect_code = diagnostic_code;
    const diagMatch = findDiagnosticCode(diagnostic_code);
    if (diagMatch) {
      if (!diagnostic_description || diagnostic_description === 'Marcas de superaquecimento e desgaste') {
        updates.diagnostic_description = diagMatch.title || diagMatch.description;
      }
      if (!technical_opinion && !w.technical_opinion && diagMatch.technical_opinion) {
        updates.technical_opinion = diagMatch.technical_opinion;
      }
    }
  }

  // Suporte a photo_slot individual imediato (1 a 20 - ALT-09)
  if (req.body.photo_slot && req.body.photo_url) {
    const slot = Number(req.body.photo_slot);
    if (slot >= 1 && slot <= 20) {
      updates[`photo_${slot}_url`] = req.body.photo_url;
      updates[`photo_${slot}_caption`] = req.body.photo_caption || `6.${slot} - Evidência técnica de bancada`;
      const curPhotos = Array.isArray(w.photos) ? [...w.photos] : [];
      curPhotos[slot - 1] = req.body.photo_url;
      updates.photos = curPhotos;
    }
  }

  // Mapeamento das fotos do laudo (6 padrão + extras até 20)
  if (Array.isArray(photos)) {
    const validPhotos = photos.filter(p => {
      const url = typeof p === 'string' ? p : (p && p.url);
      return url && typeof url === 'string' && url.trim() !== '';
    });
    updates.photos = validPhotos.map(p => typeof p === 'string' ? p : p.url);
    const maxSlots = Math.min(20, Math.max(6, validPhotos.length));
    for (let i = 0; i < maxSlots; i++) {
      const p = validPhotos[i];
      if (p) {
        const url = typeof p === 'string' ? p : (p.url || '');
        const caption = typeof p === 'object' && p.caption ? p.caption : `6.${i + 1} - Evidência técnica`;
        updates[`photo_${i + 1}_url`] = url;
        updates[`photo_${i + 1}_caption`] = caption;
      } else {
        updates[`photo_${i + 1}_url`] = null;
        updates[`photo_${i + 1}_caption`] = null;
      }
    }
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'BANCADA_TECNICA_REGISTRADA',
    details: `Diagnóstico ${diagnostic_code || updates.diagnostic_code} registrado pelo analista ${req.user.name}.${isDecisionProvided ? ` Decisão: ${finalResult}.` : ''}`,
    created_at: new Date().toISOString()
  });

  return res.json({ message: 'Dados de bancada e fotos registrados', warranty: updated });
});

// 6. EMISSÃO OFICIAL DO LAUDO TÉCNICO (FORM PIG 10.02.05-02-01)
qualidadeRouter.post('/warranties/:id/emitir-laudo', (req, res) => {
  const result = req.body.result || req.body.warranty_result;
  if (!['PROCEDENTE', 'IMPROCEDENTE'].includes(result)) {
    return res.status(400).json({ error: 'Resultado deve ser PROCEDENTE ou IMPROCEDENTE' });
  }

  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  const {
    diagnostic_code,
    diagnosed_defect_code,
    diagnostic_description,
    technical_analysis,
    technical_opinion,
    concluding_opinion,
    additional_comments,
    photos
  } = req.body;

  if (!(diagnostic_code || diagnosed_defect_code || w.diagnostic_code) ||
      !(technical_opinion || concluding_opinion || w.technical_opinion)) {
    return res.status(400).json({ error: 'Diagnóstico e parecer técnico são obrigatórios para emitir o laudo.' });
  }

  const now = new Date().toISOString();

  const updates = {
    warranty_result: result,
    is_laudo_restricted: result === 'PROCEDENTE',
    status: result === 'PROCEDENTE' ? 'LAUDO_EMITIDO_PROCEDENTE' : 'LAUDO_EMITIDO_IMPROCEDENTE',
    laudo_date: now,
    technical_analyst_name: req.user.name,
    technical_analyst_id: req.user.id,
    technical_analyst_title: req.user.title || 'Analista de Qualidade',
    technical_analyst_signature: req.user.signature || `${req.user.name} - Analista de Qualidade BorgWarner`,
    laudo_signed_at: now
  };

  const finalDiagCode = diagnostic_code || diagnosed_defect_code;
  if (finalDiagCode) {
    updates.diagnostic_code = finalDiagCode;
    updates.diagnosed_defect_code = finalDiagCode;
  }
  let finalDesc = diagnostic_description || technical_analysis;
  if (!finalDesc && finalDiagCode) {
    const diagMatch = findDiagnosticCode(finalDiagCode);
    if (diagMatch) {
      finalDesc = diagMatch.title || diagMatch.description;
    }
  }
  if (finalDesc) {
    updates.diagnostic_description = finalDesc;
  }
  const finalOpinion = technical_opinion || concluding_opinion;
  if (finalOpinion) {
    updates.technical_opinion = finalOpinion;
  }
  if (additional_comments !== undefined) {
    updates.additional_comments = additional_comments;
  }
  if (req.body.customer_recommendations !== undefined) {
    updates.customer_recommendations = req.body.customer_recommendations;
  }

  if (Array.isArray(photos)) {
    const validPhotos = photos.filter(p => {
      const url = typeof p === 'string' ? p : (p && p.url);
      return url && typeof url === 'string' && url.trim() !== '';
    });
    updates.photos = validPhotos.map(p => typeof p === 'string' ? p : p.url);
    const maxSlots = Math.min(20, Math.max(6, validPhotos.length));
    for (let i = 0; i < maxSlots; i++) {
      const p = validPhotos[i];
      if (p) {
        const url = typeof p === 'string' ? p : (p.url || '');
        const caption = typeof p === 'object' && p.caption ? p.caption : `6.${i + 1} - Evidência técnica`;
        updates[`photo_${i + 1}_url`] = url;
        updates[`photo_${i + 1}_caption`] = caption;
      } else {
        updates[`photo_${i + 1}_url`] = null;
        updates[`photo_${i + 1}_caption`] = null;
      }
    }
  }

  const supplier = db.findById('suppliers', w.supplier_id);
  const tempWarranty = {
    ...w,
    ...updates
  };

  const html = generateLaudoHtml(tempWarranty, supplier);
  updates.laudo_html = html;

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'LAUDO_OFICIAL_EMITIDO',
    details: `Laudo Técnico Oficial pericial emitido como ${result}.${updates.diagnostic_code ? ' Código: ' + updates.diagnostic_code : ''}`,
    created_at: now
  });

  return res.json({
    message: `Laudo técnico oficial emitido como ${result}!`,
    warranty: updated
  });
});

// 6.1 AUTORIZAÇÃO DE TROCA DE PEÇA (PADRÃO BORGWARNER PARA LAUDOS PROCEDENTES)
qualidadeRouter.post('/warranties/:id/autorizar-troca', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });
  if (w.warranty_result !== 'PROCEDENTE') {
    return res.status(400).json({ error: 'Apenas garantias com laudo PROCEDENTE podem autorizar troca de peça.' });
  }

  const seqCode = (w.protocol ? w.protocol.replace(/[^0-9]/g, '').slice(-4) : String(Math.floor(Math.random() * 9000) + 1000));
  const exchangeNumber = `TR-${new Date().getFullYear()}-${seqCode}`;
  const now = new Date().toISOString();

  const updates = {
    status: 'TROCA_AUTORIZADA',
    exchange_status: 'TROCA_AUTORIZADA',
    exchange_number: exchangeNumber,
    exchange_authorized_at: now,
    compensation_preference: 'TROCA'
  };

  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'TROCA_AUTORIZADA',
    details: `Troca de peça autorizada pela Qualidade (Substituição por Produto Novo). Código: ${exchangeNumber}.`,
    created_at: now
  });

  return res.json({
    message: 'Troca de peça autorizada com sucesso! Produto novo liberado para expedição.',
    exchange: {
      number: exchangeNumber,
      status: 'TROCA_AUTORIZADA',
      date: now
    },
    warranty: updated
  });
});

// 6.1.1 ATUALIZAÇÃO DO FLUXO DE ENTREGA DA PEÇA DE REPOSIÇÃO (GARANTIAS PROCEDENTES - ITENS 13 A 17)
qualidadeRouter.post('/warranties/:id/atualizar-fluxo-entrega', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  const isAllowed = w.warranty_result === 'PROCEDENTE' || w.warranty_result === 'IMPROCEDENTE' || ['LAUDO_EMITIDO_PROCEDENTE', 'LAUDO_EMITIDO_IMPROCEDENTE', 'TROCA_AUTORIZADA', 'DEVOLUCAO_EM_TRANSITO'].includes(w.status);
  if (!isAllowed) {
    return res.status(400).json({ error: 'Fluxo de entrega de reposição/retorno só é aplicável a garantias com laudo concluído.' });
  }

  const {
    // Item 13: Tratativa Pós-Análise & Disponibilidade da Peça
    replacement_availability,
    production_order_number,
    production_forecast_date,

    // Item 14: Processo de Retorno no SAP
    sap_order_number,
    sap_delivery_number,
    sap_created_at,

    // Item 15: Emissão Fiscal
    replacement_invoice_number,
    replacement_invoice_date,
    replacement_invoice_key,
    replacement_invoice_series,

    // Item 16: Preparação para Expedição (Checklist)
    sap_minuta_generated,
    labels_printed,
    material_packed,
    laudo_printed_attached,

    // Responsáveis pelas Etapas Operacionais
    stage1_responsible,
    stage2_responsible,
    stage3_responsible,
    stage4_responsible,
    stage5_responsible,

    // Item 17: Expedição & Despacho + Legado
    delivery_stage,
    carrier_id,
    delivery_carrier_id,
    tracking_code,
    delivery_tracking_code,
    is_consolidated_collection,
    invoice_number,
    estimated_date,
    delivery_estimated_date,
    dispatched_at,
    delivery_dispatched_at,
    delivered_at,
    delivery_delivered_at,
    notes,
    delivery_notes
  } = req.body;

  const now = new Date().toISOString();

  // Item 13
  const effectiveAvailability = replacement_availability !== undefined
    ? replacement_availability
    : (w.replacement_availability || 'EM_ESTOQUE');

  const effectiveProductionOrder = production_order_number !== undefined
    ? (production_order_number ? String(production_order_number).trim() : null)
    : (w.production_order_number || null);

  const effectiveProductionForecast = production_forecast_date !== undefined
    ? (production_forecast_date ? String(production_forecast_date).trim() : null)
    : (w.production_forecast_date || null);

  // Item 14
  const effectiveSapOrder = sap_order_number !== undefined
    ? (sap_order_number ? String(sap_order_number).trim() : null)
    : (w.sap_order_number || null);

  const effectiveSapDelivery = sap_delivery_number !== undefined
    ? (sap_delivery_number ? String(sap_delivery_number).trim() : null)
    : (w.sap_delivery_number || null);

  const effectiveSapCreatedAt = sap_created_at !== undefined
    ? (sap_created_at ? String(sap_created_at).trim() : null)
    : (w.sap_created_at || null);

  // Item 15
  const rawInvoice = replacement_invoice_number !== undefined
    ? replacement_invoice_number
    : (invoice_number !== undefined ? invoice_number : (w.replacement_invoice_number || w.delivery_invoice_number));
  const effectiveInvoice = rawInvoice ? String(rawInvoice).trim() : null;

  const effectiveInvoiceDate = replacement_invoice_date !== undefined
    ? (replacement_invoice_date ? String(replacement_invoice_date).trim() : null)
    : (w.replacement_invoice_date || null);

  const effectiveInvoiceKey = replacement_invoice_key !== undefined
    ? (replacement_invoice_key ? String(replacement_invoice_key).trim() : null)
    : (w.replacement_invoice_key || null);

  const effectiveInvoiceSeries = replacement_invoice_series !== undefined
    ? (replacement_invoice_series ? String(replacement_invoice_series).trim() : null)
    : (w.replacement_invoice_series || '1');

  // Item 16
  const effectiveSapMinuta = sap_minuta_generated !== undefined
    ? Boolean(sap_minuta_generated)
    : Boolean(w.sap_minuta_generated);

  const effectiveLabelsPrinted = labels_printed !== undefined
    ? Boolean(labels_printed)
    : Boolean(w.labels_printed);

  const effectiveMaterialPacked = material_packed !== undefined
    ? Boolean(material_packed)
    : Boolean(w.material_packed);

  const effectiveLaudoAttached = laudo_printed_attached !== undefined
    ? Boolean(laudo_printed_attached)
    : Boolean(w.laudo_printed_attached);

  const isChecklistComplete = effectiveSapMinuta && effectiveLabelsPrinted && effectiveMaterialPacked && effectiveLaudoAttached;

  // Responsáveis pelas Etapas
  const effectiveStage1Responsible = stage1_responsible !== undefined
    ? (stage1_responsible ? String(stage1_responsible).trim() : null)
    : (w.stage1_responsible || null);

  const effectiveStage2Responsible = stage2_responsible !== undefined
    ? (stage2_responsible ? String(stage2_responsible).trim() : null)
    : (w.stage2_responsible || null);

  const effectiveStage3Responsible = stage3_responsible !== undefined
    ? (stage3_responsible ? String(stage3_responsible).trim() : null)
    : (w.stage3_responsible || null);

  const effectiveStage4Responsible = stage4_responsible !== undefined
    ? (stage4_responsible ? String(stage4_responsible).trim() : null)
    : (w.stage4_responsible || null);

  const effectiveStage5Responsible = stage5_responsible !== undefined
    ? (stage5_responsible ? String(stage5_responsible).trim() : null)
    : (w.stage5_responsible || null);

  // Item 17
  const effectiveCarrierId = carrier_id !== undefined
    ? carrier_id
    : (delivery_carrier_id !== undefined ? delivery_carrier_id : w.delivery_carrier_id);

  let carrierName = req.body.carrier_name || w.delivery_carrier_name || null;
  if (effectiveCarrierId) {
    const carrier = db.findById('carriers', effectiveCarrierId);
    if (carrier) {
      carrierName = carrier.trade_name || carrier.company_name || carrier.name || carrierName;
    } else if (!carrierName) {
      carrierName = effectiveCarrierId;
    }
  }

  const rawTracking = tracking_code !== undefined
    ? tracking_code
    : (delivery_tracking_code !== undefined ? delivery_tracking_code : w.delivery_tracking_code);
  const effectiveTracking = rawTracking ? String(rawTracking).trim() : null;

  const effectiveConsolidated = is_consolidated_collection !== undefined
    ? Boolean(is_consolidated_collection)
    : Boolean(w.is_consolidated_collection);

  const effectiveEstimated = estimated_date !== undefined
    ? estimated_date
    : (delivery_estimated_date !== undefined ? delivery_estimated_date : w.delivery_estimated_date);

  const newDispatched = dispatched_at !== undefined
    ? (dispatched_at ? String(dispatched_at).trim() : null)
    : (delivery_dispatched_at !== undefined ? (delivery_dispatched_at ? String(delivery_dispatched_at).trim() : null) : null);

  const newDelivered = delivered_at !== undefined
    ? (delivered_at ? String(delivered_at).trim() : null)
    : (delivery_delivered_at !== undefined ? (delivery_delivered_at ? String(delivery_delivered_at).trim() : null) : null);

  const effectiveDispatched = newDispatched || w.delivery_dispatched_at || null;
  const effectiveDelivered = newDelivered || w.delivery_delivered_at || null;

  const rawNotes = notes !== undefined
    ? notes
    : (delivery_notes !== undefined ? delivery_notes : w.delivery_notes);
  const effectiveNotes = rawNotes ? String(rawNotes).trim() : null;

  // Sincronização automática da etapa na régua de 5 fases do distribuidor
  const validStages = ['AUTORIZADO', 'SEPARACAO', 'EMBALAGEM', 'ENVIO', 'ENTREGUE'];
  let stageVal = null;

  if (delivery_stage && validStages.includes(delivery_stage)) {
    stageVal = delivery_stage;
  } else if (newDelivered || delivery_stage === 'ENTREGUE') {
    stageVal = 'ENTREGUE';
  } else if (newDispatched || (effectiveTracking && effectiveCarrierId && !effectiveDelivered) || delivery_stage === 'ENVIO') {
    stageVal = 'ENVIO';
  } else if (effectiveInvoice || isChecklistComplete || delivery_stage === 'EMBALAGEM') {
    stageVal = 'EMBALAGEM';
  } else if (
    effectiveAvailability === 'AGUARDANDO_PRODUCAO' ||
    Boolean(effectiveProductionOrder) ||
    Boolean(effectiveSapOrder) ||
    Boolean(effectiveSapDelivery) ||
    delivery_stage === 'SEPARACAO'
  ) {
    stageVal = 'SEPARACAO';
  } else {
    stageVal = w.delivery_stage || 'AUTORIZADO';
  }

  const finalDispatched = (stageVal === 'ENVIO' || stageVal === 'ENTREGUE')
    ? (effectiveDispatched || now)
    : effectiveDispatched;

  const finalDelivered = (stageVal === 'ENTREGUE')
    ? (effectiveDelivered || now)
    : effectiveDelivered;

  if (['EMBALAGEM', 'ENVIO', 'ENTREGUE'].includes(stageVal)) {
    if (!effectiveSapOrder || !effectiveSapDelivery || !effectiveSapCreatedAt ||
        !effectiveInvoice || !effectiveInvoiceDate || !/^\d{44}$/.test(effectiveInvoiceKey || '')) {
      return res.status(400).json({ error: 'Conclua o pedido SAP e o faturamento da reposição antes da embalagem.' });
    }
    if (!isChecklistComplete) {
      return res.status(400).json({ error: 'Confirme os quatro itens da embalagem antes de avançar.' });
    }
  }
  if (['ENVIO', 'ENTREGUE'].includes(stageVal) &&
      (!effectiveCarrierId || !effectiveTracking || !effectiveEstimated || !effectiveDispatched)) {
    return res.status(400).json({ error: 'Informe transportadora, rastreamento, previsão e despacho antes do envio.' });
  }
  if (stageVal === 'ENTREGUE' && !effectiveDelivered) {
    return res.status(400).json({ error: 'Informe a data e hora da entrega.' });
  }

  const STAGE_LABELS = {
    AUTORIZADO: 'Troca Autorizada',
    SEPARACAO: 'Separação de Peça',
    EMBALAGEM: 'Embalagem Concluída',
    ENVIO: 'Enviado / Em Trânsito',
    ENTREGUE: 'Entregue no Distribuidor'
  };
  const stageLabel = STAGE_LABELS[stageVal] || stageVal;

  const historyEntry = {
    id: `dh_${crypto.randomUUID()}`,
    stage: stageVal,
    stage_label: stageLabel,
    replacement_availability: effectiveAvailability,
    production_order_number: effectiveProductionOrder,
    production_forecast_date: effectiveProductionForecast,
    sap_order_number: effectiveSapOrder,
    sap_delivery_number: effectiveSapDelivery,
    sap_created_at: effectiveSapCreatedAt,
    replacement_invoice_number: effectiveInvoice,
    replacement_invoice_date: effectiveInvoiceDate,
    replacement_invoice_key: effectiveInvoiceKey,
    replacement_invoice_series: effectiveInvoiceSeries,
    sap_minuta_generated: effectiveSapMinuta,
    labels_printed: effectiveLabelsPrinted,
    material_packed: effectiveMaterialPacked,
    laudo_printed_attached: effectiveLaudoAttached,
    stage1_responsible: effectiveStage1Responsible,
    stage2_responsible: effectiveStage2Responsible,
    stage3_responsible: effectiveStage3Responsible,
    stage4_responsible: effectiveStage4Responsible,
    stage5_responsible: effectiveStage5Responsible,
    carrier_id: effectiveCarrierId || null,
    carrier_name: carrierName,
    tracking_code: effectiveTracking,
    invoice_number: effectiveInvoice,
    is_consolidated_collection: effectiveConsolidated,
    estimated_date: effectiveEstimated,
    dispatched_at: finalDispatched,
    delivered_at: finalDelivered,
    notes: effectiveNotes,
    updated_by_id: req.user.id,
    updated_by_name: req.user.name,
    created_at: now
  };

  const currentHistory = Array.isArray(w.delivery_history) ? [...w.delivery_history] : [];
  currentHistory.push(historyEntry);

  const updates = {
    delivery_stage: stageVal,
    replacement_availability: effectiveAvailability,
    production_order_number: effectiveProductionOrder,
    production_forecast_date: effectiveProductionForecast,
    sap_order_number: effectiveSapOrder,
    sap_delivery_number: effectiveSapDelivery,
    sap_created_at: effectiveSapCreatedAt,
    replacement_invoice_number: effectiveInvoice,
    delivery_invoice_number: effectiveInvoice,
    replacement_invoice_date: effectiveInvoiceDate,
    replacement_invoice_key: effectiveInvoiceKey,
    replacement_invoice_series: effectiveInvoiceSeries,
    sap_minuta_generated: effectiveSapMinuta,
    labels_printed: effectiveLabelsPrinted,
    material_packed: effectiveMaterialPacked,
    laudo_printed_attached: effectiveLaudoAttached,
    stage1_responsible: effectiveStage1Responsible,
    stage2_responsible: effectiveStage2Responsible,
    stage3_responsible: effectiveStage3Responsible,
    stage4_responsible: effectiveStage4Responsible,
    stage5_responsible: effectiveStage5Responsible,
    delivery_carrier_id: effectiveCarrierId || null,
    delivery_carrier_name: carrierName,
    delivery_tracking_code: effectiveTracking,
    is_consolidated_collection: effectiveConsolidated,
    delivery_estimated_date: effectiveEstimated,
    delivery_dispatched_at: finalDispatched,
    delivery_delivered_at: finalDelivered,
    delivery_notes: effectiveNotes,
    delivery_history: currentHistory,
    updated_at: now
  };

  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);
  const updated = db.update('warranties', w.id, updates);

  const respParts = [
    effectiveStage1Responsible ? `Etapa 1: ${effectiveStage1Responsible}` : null,
    effectiveStage2Responsible ? `Etapa 2: ${effectiveStage2Responsible}` : null,
    effectiveStage3Responsible ? `Etapa 3: ${effectiveStage3Responsible}` : null,
    effectiveStage4Responsible ? `Etapa 4: ${effectiveStage4Responsible}` : null,
    effectiveStage5Responsible ? `Etapa 5: ${effectiveStage5Responsible}` : null
  ].filter(Boolean);
  const respInfo = respParts.length > 0 ? ` Responsáveis: ${respParts.join(', ')}.` : '';

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'FLUXO_ENTREGA_ATUALIZADO',
    details: `Processos internos BorgWarner (Itens 13 a 17) atualizados [${stageLabel}]. Disponibilidade: ${effectiveAvailability}.${effectiveProductionOrder ? ' OP: ' + effectiveProductionOrder + '.' : ''}${effectiveSapOrder ? ' SAP: ' + effectiveSapOrder + '.' : ''}${effectiveInvoice ? ' NF Reposição: ' + effectiveInvoice + '.' : ''}${carrierName ? ' Transportadora: ' + carrierName + '.' : ''}${effectiveTracking ? ' Rastreio: ' + effectiveTracking + '.' : ''}${respInfo}`,
    created_at: now
  });

  return res.json({
    message: 'Fluxo de entrega atualizado com sucesso!',
    warranty: updated
  });
});


// 6.2 GERAÇÃO DE CRÉDITO FINANCEIRO (EXCEÇÃO: FALTA DE PEÇA EM ESTOQUE NA FÁBRICA)
qualidadeRouter.post('/warranties/:id/gerar-credito', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });
  if (w.warranty_result !== 'PROCEDENTE') {
    return res.status(400).json({ error: 'Apenas garantias com laudo PROCEDENTE podem gerar crédito financeiro.' });
  }

  const unitPrice = Number(w.warranty_invoice_unit_price);
  if (!unitPrice || isNaN(unitPrice) || unitPrice <= 0) {
    return res.status(400).json({ error: 'Valor unitário da peça (warranty_invoice_unit_price) não informado ou inválido na Nota Fiscal.' });
  }

  const creditNumber = `CR-${new Date().getFullYear()}-${w.protocol.replace(/[^0-9]/g, '').slice(-4)}`;
  const creditAmount = unitPrice;
  const exceptionReason = req.body.exception_reason || 'Falta de Peça em Estoque na Fábrica BorgWarner';

  const updates = {
    status: 'CREDITO_GERADO',
    credit_status: 'CREDITO_GERADO',
    credit_number: creditNumber,
    credit_amount: creditAmount,
    credit_generated_at: new Date().toISOString(),
    credit_exception_reason: exceptionReason
  };
  const supplier = db.findById('suppliers', w.supplier_id);
  updates.laudo_html = generateLaudoHtml({ ...w, ...updates }, supplier);

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'CREDITO_GERADO',
    details: `Crédito financeiro de exceção aprovado e gerado no valor de R$ ${creditAmount.toFixed(2)}. Motivo: ${exceptionReason}. Autorização: ${creditNumber}`,
    created_at: new Date().toISOString()
  });

  return res.json({
    message: 'Crédito financeiro de exceção aprovado e gerado com sucesso!',
    credit: {
      number: creditNumber,
      amount: creditAmount,
      status: 'CREDITO_GERADO',
      exception_reason: exceptionReason,
      date: updates.credit_generated_at
    },
    warranty: updated
  });
});

// 7. KPIS E DASHBOARD EXECUTIVO DE QUALIDADE
qualidadeRouter.get('/kpis', (req, res) => {
  const all = db.find('warranties');
  const total = all.length;

  let procedenteCount = 0;
  let improcedenteCount = 0;
  let emAnaliseCount = 0;
  let aguardandoTriagemCount = 0;
  let slaCriticoCount = 0;
  let slaEstouradoCount = 0;

  const defectCounts = {};
  const statusCounts = {};

  for (const w of all) {
    statusCounts[w.status] = (statusCounts[w.status] || 0) + 1;
    if (w.warranty_result === 'PROCEDENTE') procedenteCount++;
    if (w.warranty_result === 'IMPROCEDENTE') improcedenteCount++;
    if (w.status === 'EM_ANALISE_TECNICA') emAnaliseCount++;
    if (w.status === 'AGUARDANDO_TRIAGEM') aguardandoTriagemCount++;

    const code = w.claimed_defect_code || 'OUTROS';
    defectCounts[code] = (defectCounts[code] || 0) + 1;

    const sla = calculateSla(w.physical_receipt_date, w.laudo_date);
    if (sla.status === 'CRITICO') slaCriticoCount++;
    if (sla.status === 'ESTOURADO') slaEstouradoCount++;
  }

  const defectPareto = Object.entries(defectCounts)
    .map(([code, count]) => ({ code, count }))
    .sort((a, b) => b.count - a.count);

  return res.json({
    totalGarantias: total,
    procedenteCount,
    improcedenteCount,
    taxaProcedencia: total > 0 ? ((procedenteCount / (procedenteCount + improcedenteCount || 1)) * 100).toFixed(1) : '0',
    emAnaliseCount,
    aguardandoTriagemCount,
    slaAlerts: {
      critico: slaCriticoCount,
      estourado: slaEstouradoCount
    },
    statusCounts,
    defectPareto
  });
});

// 6.2 DESPACHAR DEVOLUÇÃO LOGÍSTICA REVERSA (PEÇAS IMPROCEDENTES — ALT-10 COM CÓDIGOS SAP)
qualidadeRouter.post('/warranties/:id/devolucao', (req, res) => {
  const {
    carrier_id,
    carrier_name,
    return_tracking_code,
    sap_order_number,
    sap_delivery_number,
    return_invoice_number,
    replacement_invoice_number,
    return_invoice_date,
    replacement_invoice_date,
    notes
  } = req.body;
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });

  if (w.warranty_result !== 'IMPROCEDENTE') {
    return res.status(400).json({ error: 'Apenas peças com laudo IMPROCEDENTE devem ser devolvidas ao distribuidor.' });
  }
  if (!return_tracking_code || !String(return_tracking_code).trim()) {
    return res.status(400).json({ error: 'Código de rastreamento real da devolução é obrigatório.' });
  }

  let resolvedCarrierName = carrier_name || w.return_carrier_name || w.delivery_carrier_name || null;
  const effectiveCarrierId = carrier_id || w.return_carrier_id || w.carrier_id || null;
  if (effectiveCarrierId && !resolvedCarrierName) {
    const cObj = db.findById('carriers', effectiveCarrierId);
    resolvedCarrierName = cObj ? (cObj.trade_name || cObj.company_name || cObj.name) : effectiveCarrierId;
  }

  const effectiveReturnInvoice = return_invoice_number || replacement_invoice_number || w.return_invoice_number || w.replacement_invoice_number || null;
  const effectiveReturnDate = return_invoice_date || replacement_invoice_date || w.return_invoice_date || w.replacement_invoice_date || null;

  const now = new Date().toISOString();
  const updates = {
    status: 'DEVOLUCAO_EM_TRANSITO',
    return_carrier_id: effectiveCarrierId,
    return_carrier_name: resolvedCarrierName,
    delivery_carrier_id: effectiveCarrierId,
    delivery_carrier_name: resolvedCarrierName,
    return_tracking_code: return_tracking_code ? String(return_tracking_code).trim() : null,
    sap_order_number: sap_order_number !== undefined ? (sap_order_number ? String(sap_order_number).trim() : null) : (w.sap_order_number || null),
    sap_delivery_number: sap_delivery_number !== undefined ? (sap_delivery_number ? String(sap_delivery_number).trim() : null) : (w.sap_delivery_number || null),
    return_invoice_number: effectiveReturnInvoice ? String(effectiveReturnInvoice).trim() : null,
    return_invoice_date: effectiveReturnDate ? String(effectiveReturnDate).trim() : null,
    replacement_invoice_number: effectiveReturnInvoice ? String(effectiveReturnInvoice).trim() : null,
    replacement_invoice_date: effectiveReturnDate ? String(effectiveReturnDate).trim() : null,
    return_dispatched_at: now,
    return_notes: notes || null
  };

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'DEVOLUCAO_DESPACHADA',
    details: `Devolução de peça improcedente despachada para o distribuidor via ${resolvedCarrierName || 'transportadora'}. Rastreio: ${updates.return_tracking_code}.${updates.sap_order_number ? ' Pedido SAP: ' + updates.sap_order_number + '.' : ''}${updates.sap_delivery_number ? ' Delivery SAP: ' + updates.sap_delivery_number + '.' : ''}${updates.return_invoice_number ? ' NF Retorno: ' + updates.return_invoice_number + '.' : ''}${notes ? ' Obs: ' + notes : ''}`,
    created_at: now
  });

  return res.json({
    message: 'Processo de logística reversa iniciado. Peça em trânsito de retorno ao distribuidor.',
    warranty: updated
  });
});

// 6.2.1 REGISTRO DE OBSERVAÇÕES TÉCNICAS INTERNAS (AUDITORIA E SIGILO INTERNO)
qualidadeRouter.post('/warranties/:id/notas-internas', (req, res) => {
  const { note, stage } = req.body;
  if (!note || !String(note).trim()) {
    return res.status(400).json({ error: 'A anotação técnica interna não pode ser vazia.' });
  }

  const warranty = db.findById('warranties', req.params.id) || db.findOne('warranties', w => w.protocol === req.params.id);
  if (!warranty) {
    return res.status(404).json({ error: 'Garantia não encontrada.' });
  }

  const noteObj = {
    id: 'not_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    stage: stage || 'ANALISE_TECNICA',
    note: String(note).trim(),
    author_id: req.user.id,
    author_name: req.user.name || 'Analista de Qualidade',
    author_role: req.user.role,
    created_at: new Date().toISOString()
  };

  if (!Array.isArray(warranty.internal_notes)) {
    warranty.internal_notes = [];
  }
  warranty.internal_notes.push(noteObj);

  db.update('warranties', w => w.id === warranty.id, { internal_notes: warranty.internal_notes });

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: warranty.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'NOTA_TECNICA_INTERNA',
    details: `Anotação técnica interna registrada por ${req.user.name || 'Analista de Qualidade'} na etapa ${noteObj.stage}`,
    created_at: new Date().toISOString()
  });

  return res.json({ success: true, note: noteObj, warranty });
});

// 6.3 EXPORTAÇÃO CONTÁBIL DE CRÉDITOS PARA O SAP (CSV DELIMITADO POR PONTO E VÍRGULA)
qualidadeRouter.get('/credits/export', (req, res) => {
  const warranties = db.find('warranties', w => {
    return w.credit_status === 'CREDITO_GERADO' || w.warranty_result === 'PROCEDENTE';
  });

  const header = [
    'Protocolo',
    'Numero_Credito',
    'Data_Geracao',
    'CNPJ_Distribuidor',
    'Razao_Social',
    'Part_Number',
    'Numero_Serie',
    'NF_Remessa',
    'Chave_Acesso',
    'Valor_Unitario_BRL',
    'Centro_Custo',
    'Status_SAP'
  ].join(';');

  const rows = warranties.map(w => {
    const supplier = db.findById('suppliers', w.supplier_id) || {};
    const creditNum = w.credit_number || `CR-${new Date().getFullYear()}-${w.protocol ? w.protocol.replace(/[^0-9]/g, '').slice(-4) : '0000'}`;
    const dateGen = w.credit_generated_at
      ? w.credit_generated_at.split('T')[0]
      : (w.laudo_date ? w.laudo_date.split('T')[0] : new Date().toISOString().split('T')[0]);
    const cnpj = (supplier.cnpj || '').replace(/;/g, ' ');
    const company = (supplier.company_name || supplier.trade_name || '').replace(/;/g, ' ');
    const pn = (w.part_number || '').replace(/;/g, ' ');
    const sn = (w.serial_number || '').replace(/;/g, ' ');
    const nf = (w.warranty_invoice_number || '').replace(/;/g, ' ');
    const key = (w.warranty_invoice_key || '').replace(/;/g, ' ');
    const amountVal = Number(w.credit_amount || w.warranty_invoice_unit_price || 0);
    const amountFormatted = amountVal.toFixed(2).replace('.', ',');
    const costCenter = 'CC-ITA-QUAL-2026';
    const sapStatus = 'PRONTO_INTEGRACAO';

    return [
      w.protocol || '',
      creditNum,
      dateGen,
      cnpj,
      company,
      pn,
      sn,
      nf,
      key,
      amountFormatted,
      costCenter,
      sapStatus
    ].join(';');
  });

  const csvContent = '\uFEFF' + [header, ...rows].join('\r\n');
  const filename = `sap_creditos_borgwarner_${new Date().toISOString().split('T')[0]}.csv`;

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  return res.send(csvContent);
});

// EXCLUIR PROCESSO DE GARANTIA
qualidadeRouter.delete('/warranties/:id', (req, res) => {
  const w = db.findById('warranties', req.params.id) || db.findOne('warranties', x => x.protocol === req.params.id);
  if (!w) return res.status(404).json({ error: 'Garantia não encontrada' });
  for (const file of db.find('file_records', item => item.warranty_id === w.id)) {
    if (file.id) db.delete('file_records', file.id);
  }
  for (const log of db.find('audit_logs', item => item.warranty_id === w.id || item.warranty_protocol === w.protocol)) {
    if (log.id) db.delete('audit_logs', log.id);
  }
  db.delete('warranties', w.id);
  return res.json({ success: true, message: `Processo ${w.protocol} removido com sucesso`, id: w.id, protocol: w.protocol });
});
