import express from 'express';
import jwt from 'jsonwebtoken';
import { CONFIG } from '../config.js';
import { db } from '../db/database.js';
import { authenticate } from '../middleware/auth.js';
import { verifyPassword, hashPassword } from '../utils/password.js';

export const authRouter = express.Router();

const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000
};

const publicUser = (user) => {
  if (!user) return null;
  const { password_hash, ...safe } = user;
  return safe;
};

function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      supplier_id: user.supplier_id,
      carrier_id: user.carrier_id,
      reverse_logistics_type: user.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA',
      auth_version: Number(user.auth_version || 0)
    },
    CONFIG.JWT_SECRET,
    { expiresIn: CONFIG.JWT_EXPIRES_IN }
  );
}

authRouter.post('/document-session', authenticate, (req, res) => {
  const warrantyId = String(req.body?.warranty_id || '').trim();
  const warranty = db.findById('warranties', warrantyId) || db.findOne('warranties', w => w.protocol === warrantyId);
  if (!warranty) return res.status(404).json({ error: 'Garantia não encontrada.' });
  const canAccess = ['ADMIN', 'ANALISTA_QUALIDADE', 'RECEBIMENTO_DOCAS'].includes(req.user.role)
    || (req.user.role === 'FORNECEDOR' && warranty.supplier_id === req.user.supplier_id)
    || (req.user.role === 'TRANSPORTADORA' && [warranty.carrier_id, warranty.delivery_carrier_id, warranty.return_carrier_id].includes(req.user.carrier_id));
  if (!canAccess) return res.status(404).json({ error: 'Garantia não encontrada.' });
  const token = jwt.sign({
    id: req.user.id,
    auth_version: Number(req.user.auth_version || 0),
    token_use: 'document',
    warranty_id: warranty.id
  }, CONFIG.JWT_SECRET, { expiresIn: '5m' });
  res.cookie('bw_document_access', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 5 * 60 * 1000
  });
  return res.json({ expiresInSeconds: 300 });
});

authRouter.delete('/document-session', (_req, res) => {
  res.clearCookie('bw_document_access', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/'
  });
  return res.status(204).end();
});

authRouter.post('/logout', authenticate, (_req, res) => {
  res.clearCookie('bw_session', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/'
  });
  res.clearCookie('bw_document_access', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/'
  });
  return res.status(204).end();
});

// 1. LOGIN PADRAO
authRouter.post('/login', (req, res) => {
  const { email, login, username, password } = req.body;
  const rawLogin = (email || login || username || '').trim();
  if (!rawLogin || !password) {
    return res.status(400).json({ error: 'Login e senha sao obrigatorios' });
  }

  const query = rawLogin.toLowerCase();
  const user = db.findOne('users', u => {
    if (!u.email) return false;
    const uEmail = u.email.toLowerCase();
    const uPrefix = uEmail.split('@')[0];
    return uEmail === query || uPrefix === query || (u.username && u.username.toLowerCase() === query);
  });
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Credenciais invalidas' });
  }

  if (user.active === false) {
    return res.status(403).json({ error: 'Usuario inativo. Entre em contato com o administrador do sistema.' });
  }

  const token = createToken(user);
  res.cookie('bw_session', token, sessionCookieOptions);
  let supplier = null;
  let carrier = null;

  if (user.supplier_id) supplier = db.findById('suppliers', user.supplier_id);
  if (user.carrier_id) carrier = db.findById('carriers', user.carrier_id);

  return res.json({
    message: 'Login realizado com sucesso',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title || '',
      signature: user.signature || '',
      reverse_logistics_type: user.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA',
      active: user.active !== false,
      supplier_id: user.supplier_id,
      carrier_id: user.carrier_id,
      supplier,
      carrier
    }
  });
});

// 2. DADOS DO USUARIO LOGADO
authRouter.get('/me', authenticate, (req, res) => {
  const user = db.findById('users', req.user.id) || req.user;
  let supplier = null;
  let carrier = null;
  if (user.supplier_id) supplier = db.findById('suppliers', user.supplier_id);
  if (user.carrier_id) carrier = db.findById('carriers', user.carrier_id);

  return res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title || '',
      signature: user.signature || '',
      reverse_logistics_type: user.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA',
      active: user.active !== false,
      supplier_id: user.supplier_id,
      carrier_id: user.carrier_id,
      supplier,
      carrier
    }
  });
});

// 2.1 ATUALIZACAO DO PROPRIO PERFIL E ASSINATURA DIGITAL
authRouter.put('/me/profile', authenticate, (req, res) => {
  const user = db.findById('users', req.user.id);
  if (!user) return res.status(404).json({ error: 'Usuario nao encontrado' });

  const { name, title, signature, password, current_password } = req.body;
  const updates = {};

  if (name && name.trim()) updates.name = name.trim();
  if (title !== undefined) updates.title = String(title).trim();
  if (signature !== undefined) updates.signature = String(signature).trim();
  if (password !== undefined && String(password).length > 0) {
    if (String(password).length < 12) return res.status(400).json({ error: 'A nova senha deve ter pelo menos 12 caracteres.' });
    if (!current_password || !verifyPassword(current_password, user.password_hash)) {
      return res.status(403).json({ error: 'Confirme a senha atual para alterá-la.' });
    }
    updates.password_hash = hashPassword(password);
    updates.auth_version = Number(user.auth_version || 0) + 1;
  }

  const updated = db.update('users', user.id, updates);
  const { password_hash, ...safe } = updated;
  return res.json({
    message: 'Perfil e assinatura atualizados com sucesso',
    user: safe
  });
});

// 3. SELETOR RAPIDO PARA O FRONTEND (DEMO SWITCH)
authRouter.get('/demo-users', (req, res) => {
  if (process.env.NODE_ENV === 'production' || process.env.DEMO_MODE !== 'true') return res.status(404).json({ error: 'Recurso demo desativado.' });
  const analista = db.findOne('users', u => u.role === 'ANALISTA_QUALIDADE');
  const carrierUser = db.findOne('users', u => u.role === 'TRANSPORTADORA');
  const supSpUser = db.findOne('users', u => u.id === 'usr_sup_0001');
  const supPrUser = db.findOne('users', u => u.id === 'usr_sup_0002');

  return res.json({
    profiles: [
      {
        role: 'ANALISTA_QUALIDADE',
        label: 'Rafael Nunes (Qualidade BorgWarner)',
        user: publicUser(analista)
      },
      {
        role: 'FORNECEDOR_SP',
        label: 'Distribuidora Paulista (SP - CFOP 5949)',
        user: publicUser(supSpUser)
      },
      {
        role: 'FORNECEDOR_OUTRO_ESTADO',
        label: 'CBD Automotiva Curitiba (PR - CFOP 6949)',
        user: publicUser(supPrUser)
      },
      {
        role: 'TRANSPORTADORA',
        label: 'LogEx Logistica (Coletas e Entregas)',
        user: publicUser(carrierUser)
      }
    ]
  });
});

// 4. TROCA INSTANTANEA DE PERFIL DEMO
authRouter.post('/demo-switch', (req, res) => {
  if (process.env.NODE_ENV === 'production' || process.env.DEMO_MODE !== 'true') return res.status(404).json({ error: 'Recurso demo desativado.' });
  const { target } = req.body; // 'QUALIDADE', 'FORNECEDOR_SP', 'FORNECEDOR_PR', 'TRANSPORTADORA'
  let user = null;

  if (target === 'QUALIDADE') {
    user = db.findOne('users', u => u.role === 'ANALISTA_QUALIDADE');
  } else if (target === 'FORNECEDOR_SP') {
    user = db.findOne('users', u => u.id === 'usr_sup_0001');
  } else if (target === 'FORNECEDOR_PR') {
    user = db.findOne('users', u => u.id === 'usr_sup_0002');
  } else if (target === 'TRANSPORTADORA') {
    user = db.findOne('users', u => u.role === 'TRANSPORTADORA');
  }

  if (!user) {
    return res.status(404).json({ error: 'Perfil demo nao encontrado' });
  }

  const token = createToken(user);
  let supplier = null;
  let carrier = null;
  if (user.supplier_id) supplier = db.findById('suppliers', user.supplier_id);
  if (user.carrier_id) carrier = db.findById('carriers', user.carrier_id);

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title || '',
      signature: user.signature || '',
      reverse_logistics_type: user.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA',
      active: user.active !== false,
      supplier_id: user.supplier_id,
      carrier_id: user.carrier_id,
      supplier,
      carrier
    }
  });
});
