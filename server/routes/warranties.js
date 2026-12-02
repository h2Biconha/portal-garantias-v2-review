import express from 'express';
import { db } from '../db/database.js';
import { generateLaudoHtml, generateProcedenteCustomerNoticeHtml } from '../services/laudoGenerator.js';
import { calculateSla } from '../services/slaCalculator.js';
import { authenticate, authenticateHeaderOrQuery, authorizeRoles } from '../middleware/auth.js';

export const warrantiesRouter = express.Router();

function canAccessWarranty(user, warranty) {
  if (!user || !warranty) return false;
  if (['ADMIN', 'ANALISTA_QUALIDADE', 'RECEBIMENTO_DOCAS'].includes(user.role)) return true;
  if (user.role === 'FORNECEDOR') return warranty.supplier_id === user.supplier_id;
  if (user.role === 'TRANSPORTADORA') return warranty.carrier_id === user.carrier_id || warranty.delivery_carrier_id === user.carrier_id || warranty.return_carrier_id === user.carrier_id;
  return false;
}

// 0. CENTRAL DE NOTIFICAÇÕES DINÂMICAS BASEADAS EM AUDIT_LOGS E STATUS DE GARANTIAS
warrantiesRouter.get('/notifications', authenticate, (req, res) => {
  const warranties = db.find('warranties') || [];
  const logs = db.find('audit_logs') || [];
  const notifications = [];

  for (const log of logs) {
    const w = warranties.find(item => item.id === log.warranty_id || item.protocol === log.warranty_id);
    if (!w && !['ADMIN', 'ANALISTA_QUALIDADE', 'RECEBIMENTO_DOCAS'].includes(req.user.role)) continue;
    if (w && !canAccessWarranty(req.user, w)) continue;
    const protocol = w ? w.protocol : (log.warranty_id || 'Sistema');
    const customer = w ? (w.customer_name || 'Distribuidor') : '';

    let txt = log.details || log.action;
    let tone = 'blue';
    let ic = 'bell';

    if (log.action.includes('CRIACAO') || log.action.includes('CRIADA') || log.action.includes('REGISTRADA')) {
      txt = `Garantia ${protocol} aberta por ${customer}`;
      tone = 'blue';
      ic = 'file';
    } else if (log.action.includes('TRIAGEM_APROVAR') || log.action.includes('TRIAGEM_APROVADA')) {
      txt = `Triagem aprovada para ${protocol} - Solicitação de NF encaminhada`;
      tone = 'green';
      ic = 'check';
    } else if (log.action.includes('TRIAGEM_REPROVAR') || log.action.includes('TRIAGEM_REPROVADA')) {
      txt = `Triagem reprovada para ${protocol} - Laudo de recusa preliminar`;
      tone = 'red';
      ic = 'x';
    } else if (log.action.includes('NF_UPLOAD') || log.action.includes('NF_VINCULADA') || log.action.includes('NF_PENDENTE')) {
      txt = `Nota Fiscal vinculada ao protocolo ${protocol}`;
      tone = 'amber';
      ic = 'upload';
    } else if (log.action.includes('VALIDACAO_FISCAL') || log.action.includes('FISCAL_APROVADO')) {
      txt = `Auditoria fiscal da NF aprovada para ${protocol}`;
      tone = 'green';
      ic = 'check';
    } else if (log.action.includes('COLETA_AGENDADA') || log.action.includes('AGENDAR')) {
      txt = `Coleta agendada para ${protocol}`;
      tone = 'blue';
      ic = 'truck';
    } else if (log.action.includes('COLETA_CONFIRMADA') || log.action.includes('COLETADO')) {
      txt = `Coleta confirmada da peça para ${protocol} (em trânsito)`;
      tone = 'blue';
      ic = 'truck';
    } else if (log.action.includes('RECEBIMENTO_FISICO') || log.action.includes('RECEBIDO')) {
      txt = `Recebimento físico confirmado em Itatiba/SP para ${protocol} (SLA 30d iniciado)`;
      tone = 'amber';
      ic = 'clock';
    } else if (log.action.includes('LAUDO_EMITIDO') || log.action.includes('EMITIR_LAUDO')) {
      txt = `Laudo Técnico emitido para ${protocol}`;
      tone = 'green';
      ic = 'flask';
    } else if (log.action.includes('CREDITO_GERADO') || log.action.includes('GERAR_CREDITO')) {
      txt = `Crédito financeiro gerado para ${protocol}`;
      tone = 'green';
      ic = 'scale';
    } else if (log.action.includes('TROCA_AUTORIZADA')) {
      txt = `Troca de peça autorizada para ${protocol}`;
      tone = 'green';
      ic = 'check';
    } else if (log.action.includes('FOTOS_RECUSADAS')) {
      txt = `Fotos recusadas para ${protocol} - Reenvio solicitado`;
      tone = 'amber';
      ic = 'alert';
    } else if (log.action.includes('FOTOS_REENVIADAS')) {
      txt = `Novas evidências técnicas reenviadas para ${protocol}`;
      tone = 'blue';
      ic = 'upload';
    } else if (log.action.includes('CARGA_DESPACHADA')) {
      txt = `Carga despachada pelo distribuidor para ${protocol}`;
      tone = 'blue';
      ic = 'truck';
    }

    notifications.push({
      id: log.id,
      protocol: protocol,
      action: log.action,
      text: txt,
      tone: tone,
      icon: ic,
      date: log.created_at || new Date().toISOString(),
      user_name: log.user_name || 'Sistema'
    });
  }

  for (const w of warranties) {
    if (!canAccessWarranty(req.user, w)) continue;
    const hasLog = notifications.some(n => n.protocol === w.protocol);
    if (!hasLog) {
      notifications.push({
        id: `notif_${w.id}_create`,
        protocol: w.protocol,
        action: 'GARANTIA_REGISTRADA',
        text: `Garantia ${w.protocol} aberta por ${w.customer_name || 'Distribuidor'}`,
        tone: 'blue',
        icon: 'file',
        date: w.created_at || new Date().toISOString(),
        user_name: w.applicant_name || 'Distribuidor'
      });
      if (w.laudo_date) {
        notifications.push({
          id: `notif_${w.id}_laudo`,
          protocol: w.protocol,
          action: 'LAUDO_EMITIDO',
          text: `Laudo Técnico Oficial emitido para ${w.protocol} (${w.warranty_result || 'Concluído'})`,
          tone: w.warranty_result === 'PROCEDENTE' ? 'green' : 'red',
          icon: 'flask',
          date: w.laudo_date,
          user_name: 'Engenharia de Qualidade'
        });
      }
    }
  }

  notifications.sort((a, b) => new Date(b.date) - new Date(a.date));

  return res.json({
    total: notifications.length,
    notifications
  });
});

// 1. GERAR LAUDO TECNICO OFICIAL (HTML PARA IMPRESSAO/PDF)
warrantiesRouter.get('/:id/laudo', authenticateHeaderOrQuery, (req, res) => {
  let w = db.findById('warranties', req.params.id);
  if (!w) {
    w = db.find('warranties', item => item.protocol === req.params.id)[0];
  }
  if (!w) return res.status(404).send('Garantia nao encontrada');
  if (!canAccessWarranty(req.user, w)) return res.status(404).send('Garantia nao encontrada');
  if (req.user.role === 'TRANSPORTADORA') return res.status(403).send('Laudo restrito ao distribuidor e à Qualidade');

  const supplier = db.findById('suppliers', w.supplier_id);
  const isProcedente = w.warranty_result === 'PROCEDENTE' || w.status === 'LAUDO_EMITIDO_PROCEDENTE' || w.status === 'TROCA_AUTORIZADA' || w.status === 'CREDITO_GERADO';
  const isCustomerView = req.query.view === 'customer';

  const supplierRequest = req.user.role === 'FORNECEDOR';
  const customerOnly = supplierRequest && isProcedente;
  const html = (isCustomerView || customerOnly)
    ? generateProcedenteCustomerNoticeHtml(w, supplier)
    : generateLaudoHtml(w, supplier);

  if (req.query.format === 'json' && ['ADMIN', 'ANALISTA_QUALIDADE', 'RECEBIMENTO_DOCAS'].includes(req.user.role)) {
    return res.json({ html, warranty: w, supplier, restricted_internal: isProcedente });
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.send(html);
});

// 2. HISTORICO DE AUDITORIA DA GARANTIA
warrantiesRouter.get('/:id/audit-trail', authenticate, authorizeRoles('ADMIN', 'ANALISTA_QUALIDADE'), (req, res) => {
  const logs = db.find('audit_logs', l => l.warranty_id === req.params.id);
  logs.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return res.json({ logs });
});
