import { CONFIG } from '../config.js';

export function calculateSla(physicalReceiptDate, finalLaudoDate = null) {
  if (!physicalReceiptDate) {
    return {
      active: false,
      status: 'AGUARDANDO_RECEBIMENTO',
      label: 'Aguardando Chegada em Itatiba',
      daysRemaining: null,
      hoursRemaining: null,
      isOverdue: false,
      progressPercent: 0,
      targetDate: null
    };
  }

  const startDate = new Date(physicalReceiptDate);
  const targetDate = new Date(startDate.getTime() + CONFIG.RULES.SLA_DAYS_FROM_RECEIPT * 24 * 60 * 60 * 1000);
  const now = finalLaudoDate ? new Date(finalLaudoDate) : new Date();

  const totalDurationMs = targetDate.getTime() - startDate.getTime();
  const elapsedMs = now.getTime() - startDate.getTime();
  const remainingMs = targetDate.getTime() - now.getTime();

  const daysRemaining = Math.ceil(remainingMs / (1000 * 60 * 60 * 24));
  const hoursRemaining = Math.ceil(remainingMs / (1000 * 60 * 60));
  const isOverdue = remainingMs <= 0;

  let progressPercent = Math.min(100, Math.max(0, Math.round((elapsedMs / totalDurationMs) * 100)));

  let status = 'OK';
  let label = `${daysRemaining} dias restantes`;

  if (isOverdue) {
    status = 'ESTOURADO';
    label = `SLA Estourado em ${Math.abs(daysRemaining)} dias!`;
  } else if (daysRemaining <= 4) {
    status = 'CRITICO';
    label = `Crítico: apenas ${daysRemaining} dias restantes!`;
  } else if (daysRemaining <= 11) {
    status = 'ALERTA';
    label = `Atenção: ${daysRemaining} dias restantes`;
  }

  return {
    active: true,
    status,
    label,
    daysRemaining,
    hoursRemaining,
    isOverdue,
    progressPercent,
    targetDate: targetDate.toISOString(),
    receiptDate: startDate.toISOString()
  };
}
