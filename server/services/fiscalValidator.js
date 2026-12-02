import { CONFIG } from '../config.js';

export function validateFiscalInvoice({
  supplierState,
  invoiceRecipientCnpj,
  cfop,
  itemsCount,
  purchaseInvoiceNumber,
  purchaseInvoiceDate,
  productType,
  claimedDate
}) {
  const errors = [];
  const cleanBwCnpj = CONFIG.BORGWARNER.CNPJ.replace(/\D/g, '');
  const cleanRecipientCnpj = String(invoiceRecipientCnpj || '').replace(/\D/g, '');

  // 1. Destinatário DEVE ser o CNPJ BorgWarner Itatiba (61.881.058/0001-86)
  if (cleanRecipientCnpj !== cleanBwCnpj) {
    errors.push(
      `CNPJ do Destinatário inválido (${invoiceRecipientCnpj || 'vazio'}). Deve ser obrigatoriamente BorgWarner do Brasil Ltda: ${CONFIG.BORGWARNER.CNPJ}`
    );
  }

  // 2. CFOP Estrito por Estado:
  //    - Se SP: CFOP 5949
  //    - Se Outro Estado: CFOP 6949
  const cleanCfop = String(cfop || '').trim();
  const isSp = String(supplierState).toUpperCase() === 'SP';
  if (isSp) {
    if (cleanCfop !== CONFIG.RULES.CFOP_SP) {
      errors.push(
        `CFOP incorreto para distribuidor de SP (${cleanCfop}). É obrigatório utilizar CFOP ${CONFIG.RULES.CFOP_SP} (Remessa em Garantia Estadual).`
      );
    }
  } else {
    if (cleanCfop !== CONFIG.RULES.CFOP_OTHER_STATES) {
      errors.push(
        `CFOP incorreto para distribuidor interestadual (${supplierState} - ${cleanCfop}). É obrigatório utilizar CFOP ${CONFIG.RULES.CFOP_OTHER_STATES} (Remessa em Garantia Interestadual).`
      );
    }
  }

  // 3. Exatamente 1 item por NF de Garantia
  const count = Number(itemsCount) || 0;
  if (count !== 1) {
    errors.push(
      `A Nota Fiscal de Garantia contém ${count} itens. A nota de remessa de garantia DEVERÁ conter apenas 1 item (a peça reclamada). Notas com múltiplos itens são proibidas.`
    );
  }

  // 4. Vinculação com NF de Compra Original
  if (!purchaseInvoiceNumber || String(purchaseInvoiceNumber).trim() === '') {
    errors.push(
      'A Nota Fiscal de Garantia não referencia a Nota Fiscal de compra original.'
    );
  }

  if (!purchaseInvoiceDate) {
    errors.push(
      'Data de emissão da NF de compra não informada nos dados adicionais da NF de remessa.'
    );
  }

  // 5. Verificação do Prazo de Cobertura da Garantia Comercial
  //    - Turbos Novos / Reman / Thermal: 1 ano (365 dias)
  //    - Conjuntos Centrais: 6 meses (180 dias)
  let warrantyPeriodExceeded = false;
  if (purchaseInvoiceDate) {
    const buyDate = new Date(purchaseInvoiceDate);
    const refDate = claimedDate ? new Date(claimedDate) : new Date();
    const diffDays = Math.floor((refDate - buyDate) / (1000 * 60 * 60 * 24));
    
    let maxAllowedDays = CONFIG.RULES.WARRANTY_DAYS.TURBO_NEW;
    if (productType === 'CONJUNTO_CENTRAL') {
      maxAllowedDays = CONFIG.RULES.WARRANTY_DAYS.CORE_ASSEMBLY;
    }

    if (diffDays > maxAllowedDays) {
      warrantyPeriodExceeded = true;
      errors.push(
        `Prazo de garantia comercial expirado. Passaram-se ${diffDays} dias desde a compra em ${purchaseInvoiceDate} (limite de ${maxAllowedDays} dias para ${productType}).`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warrantyPeriodExceeded
  };
}
