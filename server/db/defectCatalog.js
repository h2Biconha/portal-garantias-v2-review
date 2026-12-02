import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CATALOG_FILE = path.join(__dirname, 'defect_catalog_data.json');

function loadCatalog() {
  try {
    const raw = fs.readFileSync(CATALOG_FILE, 'utf8');
    const data = JSON.parse(raw);

    const claimed = Array.isArray(data.claimed) ? data.claimed : [];
    const turboList = Array.isArray(data.turbo) ? data.turbo : [];
    const thermalList = Array.isArray(data.thermal) ? data.thermal : [];

    const diagnostic = [];

    for (const c of turboList) {
      const defaultOpinion = (c.items && c.items[0] && c.items[0].text) ? c.items[0].text : (c.technical_opinion || c.description);
      diagnostic.push({
        code: c.code,
        category: 'DIAGNOSTICO',
        product_line: c.product_line || 'TURBOS',
        description: c.description,
        result_suggestion: c.result_suggestion || 'IMPROCEDENTE',
        technical_opinion: defaultOpinion,
        items: c.items || []
      });
    }

    for (const c of thermalList) {
      if (['DP', 'DM'].includes(c.code) && diagnostic.some(x => x.code === c.code && x.product_line === 'AMBOS')) {
        continue;
      }
      const defaultOpinion = (c.items && c.items[0] && c.items[0].text) ? c.items[0].text : (c.technical_opinion || c.description);
      diagnostic.push({
        code: c.code,
        category: 'DIAGNOSTICO',
        product_line: c.product_line || 'THERMAL',
        description: c.description,
        result_suggestion: c.result_suggestion || 'IMPROCEDENTE',
        technical_opinion: defaultOpinion,
        items: c.items || []
      });
    }

    return {
      claimed,
      diagnostic,
      official: [...claimed, ...diagnostic]
    };
  } catch (err) {
    console.warn('[DEFECT_CATALOG] Erro ao carregar catálogo de defeitos:', err.message);
    return { claimed: [], diagnostic: [], official: [] };
  }
}

const catalogData = loadCatalog();

export const CLAIMED_DEFECT_CODES = catalogData.claimed;
export const DIAGNOSTIC_DEFECT_CODES = catalogData.diagnostic;
export const OFFICIAL_DEFECT_CODES = catalogData.official;

export function findDiagnosticCode(codeOrItem) {
  if (!codeOrItem) return null;
  const target = String(codeOrItem).trim().toUpperCase();

  // 1. Busca exata por item específico (ex: "LC (01)", "PQ (01)")
  for (const entry of DIAGNOSTIC_DEFECT_CODES) {
    if (Array.isArray(entry.items)) {
      const matchItem = entry.items.find(it => it.item && it.item.toUpperCase() === target);
      if (matchItem) {
        return {
          base_code: entry.code,
          item: matchItem.item,
          title: matchItem.title,
          description: entry.description,
          product_line: entry.product_line,
          result_suggestion: entry.result_suggestion,
          technical_opinion: matchItem.text
        };
      }
    }
  }

  // 2. Busca por código base (ex: "LC", "PQ", "DP")
  const baseCode = target.split(' ')[0].replace(/[^A-Z0-9]/g, '');
  const entry = DIAGNOSTIC_DEFECT_CODES.find(c => c.code.toUpperCase() === baseCode || c.code.toUpperCase() === target);
  if (entry) {
    const firstItem = (entry.items && entry.items[0]) || null;
    return {
      base_code: entry.code,
      item: firstItem ? firstItem.item : entry.code,
      title: firstItem ? firstItem.title : `${entry.code} — ${entry.description}`,
      description: entry.description,
      product_line: entry.product_line,
      result_suggestion: entry.result_suggestion,
      technical_opinion: firstItem ? firstItem.text : entry.technical_opinion
    };
  }

  return null;
}
