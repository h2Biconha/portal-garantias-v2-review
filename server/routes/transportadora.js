import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

export const transportadoraRouter = express.Router();
transportadoraRouter.use(authenticate, authorizeRoles('TRANSPORTADORA', 'ADMIN'));

function carrierCanAccess(req, warranty, mode = 'any') {
  if (req.user.role === 'ADMIN') return true;
  const assigned = mode === 'return'
    ? warranty.return_carrier_id === req.user.carrier_id
    : mode === 'outbound'
      ? [warranty.carrier_id, warranty.delivery_carrier_id].includes(req.user.carrier_id)
      : [warranty.carrier_id, warranty.delivery_carrier_id, warranty.return_carrier_id].includes(req.user.carrier_id);
  return Boolean(req.user.carrier_id && assigned);
}

function carrierSafeWarranty(w) {
  return Object.fromEntries(Object.entries(w).filter(([key]) => {
    const normalized = key.toLowerCase();
    return !['internal_notes', 'technical_opinion', 'customer_recommendations', 'engineering_diagnosis',
      'root_cause', 'is_laudo_restricted', 'warranty_result', 'credit_amount', 'warranty_invoice_unit_price'].includes(key)
      && !normalized.includes('laudo') && !normalized.includes('diagnos')
      && !normalized.endsWith('_url') && !normalized.includes('photo') && !normalized.includes('video');
  }));
}

// 1. LISTAR COLETAS DA TRANSPORTADORA LOGADA
transportadoraRouter.get('/shipments', (req, res) => {
  const carrierId = req.user.carrier_id;
  const list = db.find('warranties', w => {
    if (req.user.role === 'TRANSPORTADORA' && !carrierCanAccess(req, w)) return false;
    return [
      'TRIAGEM_APROVADA',
      'NF_APROVADA',
      'COLETA_AGENDADA',
      'COLETA_COM_OCORRENCIA',
      'COLETADO',
      'EM_TRANSITO',
      'ENTREGUE_ITATIBA',
      'DEVOLUCAO_EM_TRANSITO',
      'DEVOLVIDO_AO_DISTRIBUIDOR'
    ].includes(w.status);
  });

  const enhanced = list.map(w => {
    const supplier = db.findById('suppliers', w.supplier_id);
    return { ...carrierSafeWarranty(w), supplier: supplier && { id: supplier.id, name: supplier.name, cnpj: supplier.cnpj, address: supplier.address, city: supplier.city, state: supplier.state, phone: supplier.phone, email: supplier.email } };
  });

  return res.json({ total: enhanced.length, shipments: enhanced });
});

// 2. AGENDAR DATA DE COLETA NO DISTRIBUIDOR
transportadoraRouter.post('/shipments/:id/agendar', (req, res) => {
  const { scheduled_date, time_window, driver_name, vehicle_plate, notes } = req.body;
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Remessa não encontrada' });
  if (!carrierCanAccess(req, w, 'outbound')) return res.status(404).json({ error: 'Remessa não encontrada' });

  if (!scheduled_date) {
    return res.status(400).json({ error: 'Data de agendamento (scheduled_date) é obrigatória.' });
  }

  const schedDate = scheduled_date;
  const updates = {
    status: 'COLETA_AGENDADA',
    pickup_scheduled_date: schedDate,
    pickup_time_window: time_window || null,
    pickup_driver_name: driver_name || null,
    pickup_vehicle_plate: vehicle_plate || null,
    pickup_notes: notes || null
  };

  const updated = db.update('warranties', w.id, updates);

  const detailParts = [`Coleta agendada pela transportadora para ${schedDate}.`];
  if (time_window) detailParts.push(`Janela: ${time_window}.`);
  if (driver_name) detailParts.push(`Motorista: ${driver_name}.`);
  if (vehicle_plate) detailParts.push(`Placa: ${vehicle_plate}.`);
  if (notes) detailParts.push(`Obs: ${notes}`);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'COLETA_AGENDADA',
    details: detailParts.join(' '),
    created_at: new Date().toISOString()
  });

  return res.json({ message: 'Coleta agendada com sucesso', warranty: carrierSafeWarranty(updated) });
});

// 3. REGISTRAR OCORRÊNCIA LOGÍSTICA
transportadoraRouter.post('/shipments/:id/registrar-ocorrencia', (req, res) => {
  const { incident_type, notes, reschedule_date } = req.body;
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Remessa não encontrada' });
  if (!carrierCanAccess(req, w, 'outbound')) return res.status(404).json({ error: 'Remessa não encontrada' });

  const updates = {
    status: 'COLETA_COM_OCORRENCIA',
    carrier_incident_notes: notes || incident_type || 'Ocorrência registrada',
    carrier_incident_type: incident_type || null,
    carrier_reschedule_date: reschedule_date || null
  };

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'OCORRENCIA_LOGISTICA',
    details: `Ocorrência registrada: ${incident_type ? '[' + incident_type + '] ' : ''}${notes || ''}${reschedule_date ? ' (Reagendamento: ' + reschedule_date + ')' : ''}`,
    created_at: new Date().toISOString()
  });

  return res.json({ message: 'Ocorrência registrada', warranty: carrierSafeWarranty(updated) });
});

// 4. CONFIRMAR COLETA REALIZADA (COM COMPROVANTE, RASTREIO E CHAVE CT-e)
const handleConfirmarColeta = (req, res) => {
  const { cte_key, driver_name, receipt_url, tracking_code, volumes_collected, pickup_date } = req.body;
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Remessa não encontrada' });
  if (!carrierCanAccess(req, w, 'outbound')) return res.status(404).json({ error: 'Remessa não encontrada' });
  if (!tracking_code || !String(tracking_code).trim()) return res.status(400).json({ error: 'Código de rastreio obrigatório.' });

  const updates = {
    status: 'EM_TRANSITO',
    pickup_confirmed_date: pickup_date || new Date().toISOString(),
    pickup_receipt_url: receipt_url || null,
    tracking_code: String(tracking_code).trim(),
    cte_key: cte_key || w.cte_key || null,
    driver_name: driver_name || w.pickup_driver_name || null,
    volumes_collected: Number(volumes_collected) || 1
  };

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'COLETA_CONFIRMADA',
    details: `Peça coletada no fornecedor. Em trânsito para Itatiba. Código de rastreio: ${updates.tracking_code || 'Não informado'}${updates.cte_key ? ' (CT-e: ' + updates.cte_key + ')' : ''}${driver_name ? ' Motorista: ' + driver_name : ''}`,
    created_at: new Date().toISOString()
  });

  return res.json({ message: 'Coleta confirmada. Carga em trânsito!', warranty: carrierSafeWarranty(updated) });
};

transportadoraRouter.post('/shipments/:id/confirmar-coleta', handleConfirmarColeta);
transportadoraRouter.post('/shipments/:id/coletar', handleConfirmarColeta);

// 5. CONFIRMAR ENTREGA FÍSICA NAS DOCAS DA BORGWARNER EM ITATIBA/SP
const handleConfirmarEntrega = (req, res) => {
  const { received_by, gate_protocol, cargo_condition, delivery_date, notes, receipt_url } = req.body;
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Remessa não encontrada' });
  if (!carrierCanAccess(req, w, 'outbound')) return res.status(404).json({ error: 'Remessa não encontrada' });

  const updates = {
    status: 'ENTREGUE_ITATIBA',
    delivered_itatiba_date: delivery_date || new Date().toISOString(),
    delivered_itatiba_receipt_url: receipt_url || null,
    delivered_received_by: received_by || req.user.name || null,
    delivered_gate_protocol: gate_protocol || null,
    delivered_cargo_condition: cargo_condition || 'INTEGRA',
    delivered_notes: notes || null
  };

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'ENTREGA_ITATIBA_CONFIRMADA',
    details: `Carga entregue na portaria/docas da planta de Itatiba/SP pela transportadora.${updates.delivered_received_by ? ' Recebedor: ' + updates.delivered_received_by : ''}${gate_protocol ? ' Protocolo: ' + gate_protocol : ''}`,
    created_at: new Date().toISOString()
  });

  return res.json({ message: 'Entrega na planta de Itatiba confirmada!', warranty: carrierSafeWarranty(updated) });
};

transportadoraRouter.post('/shipments/:id/confirmar-entrega', handleConfirmarEntrega);
transportadoraRouter.post('/shipments/:id/entregar', handleConfirmarEntrega);

// 6. CONFIRMAR DEVOLUÇÃO FÍSICA AO DISTRIBUIDOR (LOGÍSTICA REVERSA)
transportadoraRouter.post('/shipments/:id/confirmar-devolucao', (req, res) => {
  const { return_receipt_protocol, notes, delivery_date } = req.body;
  const w = db.findById('warranties', req.params.id);
  if (!w) return res.status(404).json({ error: 'Remessa de devolução não encontrada' });
  if (!carrierCanAccess(req, w, 'return')) {
    return res.status(404).json({ error: 'Remessa de devolução não encontrada' });
  }
  if (w.status !== 'DEVOLUCAO_EM_TRANSITO') {
    return res.status(409).json({ error: 'A devolução precisa estar em trânsito para confirmar a entrega.' });
  }

  const now = delivery_date || new Date().toISOString();
  const receiptProtocol = return_receipt_protocol || req.body.protocol || `BW-DEV-REC-${Date.now()}`;

  const updates = {
    status: 'DEVOLVIDO_AO_DISTRIBUIDOR',
    return_delivered_at: now,
    return_receipt_protocol: receiptProtocol,
    return_delivery_notes: notes || null
  };

  const updated = db.update('warranties', w.id, updates);

  db.insert('audit_logs', {
    id: `log_${crypto.randomUUID()}`,
    warranty_id: w.id,
    user_id: req.user.id,
    user_name: req.user.name,
    action: 'DEVOLUCAO_ENTREGUE',
    details: `Peça devolvida com sucesso ao distribuidor. Protocolo de comprovante: ${receiptProtocol}.${notes ? ' Obs: ' + notes : ''}`,
    created_at: now
  });

  return res.json({
    message: 'Devolução confirmada com sucesso ao distribuidor!',
    warranty: carrierSafeWarranty(updated)
  });
});
