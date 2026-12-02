import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

export const carriersRouter = express.Router();
carriersRouter.use(authenticate, authorizeRoles('ADMIN'));

function validate(raw) {
  const carrier = Object.fromEntries(['cnpj','company_name','trade_name','contact_email','contact_phone'].map(key => [key, String(raw[key] ?? '').trim()]));
  carrier.cnpj = carrier.cnpj.replace(/\D/g, '');
  carrier.contact_email = carrier.contact_email.toLowerCase();
  if (carrier.cnpj.length !== 14) return { error: 'CNPJ deve ter 14 dígitos.' };
  if (Object.values(carrier).some(value => !value)) return { error: 'Preencha todos os campos da transportadora.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(carrier.contact_email)) return { error: 'E-mail de contato inválido.' };
  return { carrier };
}

carriersRouter.get('/', (_req, res) => res.json({ carriers: db.find('carriers'), total: db.count('carriers') }));

carriersRouter.post('/', (req, res) => {
  const { carrier, error } = validate(req.body);
  if (error) return res.status(400).json({ error });
  if (db.findOne('carriers', c => c.cnpj.replace(/\D/g, '') === carrier.cnpj)) return res.status(409).json({ error: 'CNPJ já cadastrado.' });
  const created = { id: `carr_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`, ...carrier, created_at: new Date().toISOString() };
  db.insert('carriers', created);
  return res.status(201).json({ carrier: created });
});

carriersRouter.put('/:id', (req, res) => {
  const current = db.findById('carriers', req.params.id);
  if (!current) return res.status(404).json({ error: 'Transportadora não encontrada.' });
  const { carrier, error } = validate({ ...current, ...req.body });
  if (error) return res.status(400).json({ error });
  if (db.findOne('carriers', c => c.id !== current.id && c.cnpj.replace(/\D/g, '') === carrier.cnpj)) return res.status(409).json({ error: 'CNPJ já cadastrado.' });
  return res.json({ carrier: db.update('carriers', current.id, carrier) });
});
