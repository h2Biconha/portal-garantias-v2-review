import { db } from '../db/database.js';
import { syncDbToSupabase } from '../services/supabaseStorage.js';
import { getDemoWarrantyProcess, getDemoWarrantyProcess2, getDemoWarrantyProcess3, getDemoAuditLogs } from './seed_demo_process.js';

console.log('[CLEAN] Limpando garantias do sistema e preservando BW-2026-0001, BW-2026-0002 e BW-2026-0003...');
const w1 = getDemoWarrantyProcess();
const w2 = getDemoWarrantyProcess2();
const w3 = getDemoWarrantyProcess3();
const logs = getDemoAuditLogs();

db.tables.warranties = [w1, w2, w3];
db.tables.audit_logs = logs;
db._sequenceCounter = 3;
db.rebuildIndices();
db.save(true);
await syncDbToSupabase(db.tables);
console.log(`[CLEAN] Sucesso! Garantias preservadas: ${db.tables.warranties.length}, Logs: ${db.tables.audit_logs.length}`);

