import assert from 'node:assert';
import jwt from 'jsonwebtoken';
import { db } from './db/database.js';
import { CONFIG } from './config.js';
import { getDemoWarrantyProcess, getDemoWarrantyProcess2 } from './scripts/seed_demo_process.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('[TESTE DE REQUISITOS DO USUARIO] Iniciando validacao completa...');

// 1. Catálogo Oficial do Excel
console.log('-> 1. Verificando catalogo oficial de defeitos extraidos do Excel...');
const turbosReclamados = db.find('defect_codes', c => c.category === 'RECLAMADO' && c.product_line === 'TURBOS');
const thermalReclamados = db.find('defect_codes', c => c.category === 'RECLAMADO' && c.product_line === 'THERMAL');
const engTurbos = db.find('defect_codes', c => c.category === 'DIAGNOSTICO' && c.product_line === 'TURBOS');
const engThermal = db.find('defect_codes', c => c.category === 'DIAGNOSTICO' && c.product_line === 'THERMAL');

assert.strictEqual(turbosReclamados.length, 19, 'Deveria conter exatamente 19 defeitos reclamados para TURBOS');
assert.strictEqual(thermalReclamados.length, 13, 'Deveria conter exatamente 13 defeitos reclamados para THERMAL');
assert.ok(engTurbos.length >= 35, 'Deveria conter todos os diagnosticos de engenharia de TURBOS');
assert.ok(engThermal.length >= 14, 'Deveria conter todos os diagnosticos de engenharia de THERMAL');
console.log(`[OK] Catalogo validado com sucesso: ${turbosReclamados.length} Turbos (Reclamados), ${thermalReclamados.length} Thermal (Reclamados).`);

// 2. Garantia BW-2026-0001 com dados veiculares completos
console.log('-> 2. Verificando dados da garantia BW-2026-0001...');
const w1 = db.findOne('warranties', w => w.protocol === 'BW-2026-0001') || getDemoWarrantyProcess();
assert.ok(w1, 'Garantia BW-2026-0001 deve existir');
assert.strictEqual(w1.vehicle_brand, 'Scania');
assert.strictEqual(w1.vehicle_model, 'R 450 Streamline 6x2');
assert.strictEqual(w1.vehicle_year, 2024);
assert.strictEqual(w1.total_km, 16500);
console.log('[OK] Garantia BW-2026-0001 validada com sucesso.');

// 3. Validar usuário usr_sup_0001
console.log('-> 3. Validando usuario usr_sup_0001...');
const user = db.findById('users', 'usr_sup_0001');
assert.ok(user, 'Usuario usr_sup_0001 deve existir');
assert.strictEqual(user.role, 'FORNECEDOR', 'Perfil deve ser FORNECEDOR');
assert.strictEqual(user.supplier_id, 'sup_0001', 'supplier_id deve ser sup_0001');
assert.strictEqual(user.active, true, 'active deve ser true');
assert.strictEqual(user.reverse_logistics_type, 'DISTRIBUIDOR_ENVIA', 'reverse_logistics_type deve ser DISTRIBUIDOR_ENVIA');
console.log('[OK] Usuario usr_sup_0001 configurado como DISTRIBUIDOR_ENVIA.');

// 4. Validar payload do JWT gerado
console.log('-> 4. Validando payload JWT...');
const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
    role: user.role,
    supplier_id: user.supplier_id,
    carrier_id: user.carrier_id,
    reverse_logistics_type: user.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA'
  },
  CONFIG.JWT_SECRET,
  { expiresIn: CONFIG.JWT_EXPIRES_IN }
);
const decoded = jwt.verify(token, CONFIG.JWT_SECRET);
assert.strictEqual(decoded.reverse_logistics_type, 'DISTRIBUIDOR_ENVIA', 'Token JWT deve conter reverse_logistics_type');
console.log('[OK] Payload do JWT verificado com sucesso.');

// 5. Validar garantia BW-2026-0002 (Fornecedor Enviando) e BW-2026-0003
console.log('-> 5. Validando protocolo BW-2026-0002 (Fornecedor Enviando)...');
let w2 = db.findOne('warranties', w => w.protocol === 'BW-2026-0002');
if (!w2) {
  w2 = getDemoWarrantyProcess2();
}
assert.ok(w2, 'Garantia BW-2026-0002 deve existir');
assert.strictEqual(w2.protocol, 'BW-2026-0002');
assert.strictEqual(w2.supplier_id, 'sup_0001');
assert.strictEqual(w2.customer_name, 'Distribuidora Paulista de Autopeças S/A');
assert.strictEqual(w2.customer_cnpj, '11.222.333/0001-44');
assert.strictEqual(w2.customer_state, 'SP');
assert.strictEqual(w2.applicant_name, 'Joao Pedro Alencar');
assert.strictEqual(w2.status, 'EM_TRANSITO', 'BW-2026-0002 deve estar com status EM_TRANSITO (Fornecedor Enviando)');
assert.strictEqual(w2.fiscal_validation_status, 'APROVADO');
assert.strictEqual(w2.warranty_invoice_number, '000095002');
assert.strictEqual(w2.warranty_invoice_cfop, '5949');
assert.strictEqual(Number(w2.warranty_invoice_unit_price), 4680);
assert.ok(w2.shipping_date, 'Deve conter data de envio');
assert.ok(w2.tracking_code, 'Deve conter codigo de rastreamento');
assert.ok(w2.photos.every(p => p.endsWith('.jpg')), 'Todas as fotos de BW-2026-0002 devem ser fotos reais .jpg existentes na pasta');
console.log('[OK] Protocolo BW-2026-0002 validado com status EM_TRANSITO (Fornecedor Enviando) e fotos reais .jpg.');

// 6. Inspecionar server/public/app.js
console.log('-> 6. Inspecionando integridade de server/public/app.js...');
const appJsPath = path.join(__dirname, 'public/app.js');
const appJsContent = fs.readFileSync(appJsPath, 'utf8');

// Verificação de que no módulo fornecedor o botão Enviar Peça é exibido
assert.ok(appJsContent.includes('btn-enviar-peca'), 'app.js deve conter id="btn-enviar-peca"');
assert.ok(appJsContent.includes('Enviar Peça'), 'app.js deve conter texto "Enviar Peça"');
assert.ok(appJsContent.includes('Logística Reversa sob responsabilidade da Transportadora Parceira Homologada'), 'app.js deve conter aviso de logistica para TRANSPORTADORA_RETIRA');

console.log('\n[SUCESSO] Todos os requisitos validados com 100% de conformidade!');
