import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadEnvFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) return;
    const raw = fs.readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const cleanLine = trimmed.startsWith('export ') ? trimmed.slice(7).trim() : trimmed;
      const eqIdx = cleanLine.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = cleanLine.slice(0, eqIdx).trim();
      let val = cleanLine.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch (_err) {
    // Ignora falha de leitura em ambientes sem acesso ao arquivo .env
  }
}

loadEnvFile(path.resolve(__dirname, '../.env'));
loadEnvFile(path.resolve(__dirname, '.env'));

function resolveJwtSecret() {
  const envSecret = (process.env.JWT_SECRET || '').trim();
  if (envSecret) {
    if (process.env.NODE_ENV === 'production' && envSecret.length < 64) {
      throw new Error('FATAL: Em producao, JWT_SECRET deve ter pelo menos 64 caracteres aleatorios.');
    }
    return envSecret;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('FATAL: Variavel de ambiente JWT_SECRET obrigatoria em ambiente de producao.');
  }
  if (process.env.NODE_ENV !== 'test') {
    console.warn('[CONFIG] JWT_SECRET nao definido; utilizando segredo efemero em memoria para ambiente nao-producao.');
  }
  return crypto.randomBytes(32).toString('hex');
}

export const DEFAULT_RAFAEL_SIGNATURE = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="320" height="80"><path d="M 28 58 C 32 38, 38 18, 48 16 C 58 14, 68 28, 55 42 C 45 52, 38 60, 48 62 C 58 64, 75 42, 88 42 C 98 42, 104 54, 114 52 C 124 50, 132 36, 142 36 C 150 36, 154 48, 164 46 C 172 44, 185 24, 192 24 C 198 24, 190 54, 185 60 C 180 66, 195 44, 215 42 C 230 40, 245 50, 260 44 C 275 38, 288 46, 302 42 M 35 68 Q 160 56, 308 48" fill="none" stroke="#0F253A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');

export const CONFIG = {
  PORT: process.env.PORT || 3001,
  JWT_SECRET: resolveJwtSecret(),
  JWT_EXPIRES_IN: '7d',
  SUPABASE: {
    URL: process.env.SUPABASE_URL || '',
    KEY: process.env.SUPABASE_KEY || '',
    BUCKET: process.env.SUPABASE_BUCKET || 'garantias'
  },
  BORGWARNER: {
    NAME: 'BorgWarner do Brasil Ltda.',
    CNPJ: '61.881.058/0001-86',
    ADDRESS: 'Avenida Fioravante Piovani, 2500 - Jardim das Laranjeiras',
    CITY: 'Itatiba',
    STATE: 'SP',
    ZIP: '13257-700',
    PHONE: '+55 11 3183-0505',
    SAC: '0800 722 5701',
    WHATSAPP: '+55 (11) 94235-1797',
    EMAIL: 'garantia@borgwarner.com',
    FORM_CODE: 'Form PIG 10.02.05-02-01 (Laudo Técnico Garantia / After Turbos)'
  },
  RULES: {
    CFOP_SP: '5949',
    CFOP_OTHER_STATES: '6949',
    MAX_ITEMS_PER_NF: 1,
    SLA_DAYS_FROM_RECEIPT: 30,
    WARRANTY_DAYS: {
      TURBO_NEW: 365,
      TURBO_REMAN: 365,
      THERMAL_CLUTCH: 365,
      THERMAL_FAN: 365,
      CORE_ASSEMBLY: 180 // 6 meses para conjuntos centrais
    }
  }
};

if (process.env.NODE_ENV === 'production' && process.env.PERSISTENCE_DRIVER !== 'postgres') {
  throw new Error('FATAL: Configure PERSISTENCE_DRIVER=postgres e DATABASE_URL para producao.');
}
if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
  throw new Error('FATAL: DATABASE_URL obrigatoria em ambiente de producao.');
}
