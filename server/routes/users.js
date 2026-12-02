import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

export const usersRouter = express.Router();

function sanitizeUser(u) {
  if (!u) return null;
  const { password_hash, ...safe } = u;
  return safe;
}

usersRouter.use(authenticate);

// 1. LISTAGEM DE USUARIOS COM FILTROS AVANCADOS
usersRouter.get('/', authorizeRoles('ADMIN'), (req, res) => {
  const { search, role, status, reverse_logistics_type } = req.query;

  let list = db.find('users');

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(u =>
      (u.name && u.name.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.title && u.title.toLowerCase().includes(q)) ||
      (u.signature && u.signature.toLowerCase().includes(q))
    );
  }

  if (role && role !== 'TODOS') {
    list = list.filter(u => u.role === role);
  }

  if (status && status !== 'TODOS') {
    const wantActive = status === 'ATIVO' || status === 'true';
    list = list.filter(u => (u.active !== false) === wantActive);
  }

  if (reverse_logistics_type && reverse_logistics_type !== 'TODOS') {
    list = list.filter(u => (u.reverse_logistics_type || 'DISTRIBUIDOR_ENVIA') === reverse_logistics_type);
  }

  const safeList = list.map(sanitizeUser);
  return res.json({
    users: safeList,
    total: safeList.length
  });
});

// 2. ATUALIZACAO DO PROPRIO PERFIL E ASSINATURA
usersRouter.put('/profile', (req, res) => {
  const user = db.findById('users', req.user.id);
  if (!user) return res.status(404).json({ error: 'Usuario nao encontrado' });

  const { name, title, signature, password, current_password } = req.body;
  const updates = {};

  if (name && name.trim()) updates.name = name.trim();
  if (title !== undefined) updates.title = String(title).trim();
  if (signature !== undefined) updates.signature = String(signature).trim();
  if (password && String(password).length) {
    if (String(password).length < 12) return res.status(400).json({ error: 'A senha deve ter pelo menos 12 caracteres.' });
    if (!current_password || !verifyPassword(current_password, user.password_hash)) return res.status(403).json({ error: 'Confirme a senha atual para alterá-la.' });
    updates.password_hash = hashPassword(password);
    updates.auth_version = Number(user.auth_version || 0) + 1;
  }

  const updated = db.update('users', user.id, updates);
  return res.json({
    message: 'Perfil e assinatura atualizados com sucesso',
    user: sanitizeUser(updated)
  });
});

// 3. CONSULTA DE USUARIO ESPECIFICO POR ID
usersRouter.get('/:id', (req, res) => {
  const isSelf = req.user.id === req.params.id;
  const isPrivileged = req.user.role === 'ADMIN';

  if (!isSelf && !isPrivileged) {
    return res.status(403).json({ error: 'Acesso negado' });
  }

  const user = db.findById('users', req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuario nao encontrado' });

  return res.json({ user: sanitizeUser(user) });
});

// 4. CADASTRO DE NOVO USUARIO COM DROPDOWN DE LOGISTICA REVERSA E ASSINATURA
usersRouter.post('/', authorizeRoles('ADMIN'), (req, res) => {
  const {
    name,
    email,
    password,
    role,
    title,
    signature,
    reverse_logistics_type,
    active,
    supplier_id,
    carrier_id
  } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'O nome completo do usuario e obrigatorio.' });
  }
  if (!email || !email.trim()) {
    return res.status(400).json({ error: 'O e-mail corporativo e obrigatorio.' });
  }

  const cleanEmail = email.trim().toLowerCase();

  const existing = db.findOne('users', u => u.email.toLowerCase() === cleanEmail);
  if (existing) {
    return res.status(400).json({ error: 'E-mail ja cadastrado no sistema para outro usuario.' });
  }

  const finalRole = role || 'FORNECEDOR';
  if (finalRole === 'FORNECEDOR' && !db.findById('suppliers', supplier_id)) {
    return res.status(400).json({ error: 'Selecione uma filial cadastrada para o distribuidor.' });
  }
  if (finalRole === 'TRANSPORTADORA' && !db.findById('carriers', carrier_id)) {
    return res.status(400).json({ error: 'Selecione uma transportadora cadastrada.' });
  }
  if (!password || String(password).length < 12) {
    return res.status(400).json({ error: 'Informe uma senha com pelo menos 12 caracteres.' });
  }
  const finalLogistics = reverse_logistics_type === 'TRANSPORTADORA_RETIRA'
    ? 'TRANSPORTADORA_RETIRA'
    : 'DISTRIBUIDOR_ENVIA';

  const defaultTitle = finalRole === 'ANALISTA_QUALIDADE'
    ? 'Analista de Qualidade'
    : (finalRole === 'ADMIN'
      ? 'Administrador do Sistema'
      : (finalRole === 'TRANSPORTADORA'
        ? 'Operador Logistico'
        : (finalRole === 'RECEBIMENTO_DOCAS' ? 'Operador de Recebimento / Portaria Itatiba' : 'Responsavel Distribuidor')));

  const finalTitle = title !== undefined && String(title).trim() !== '' ? String(title).trim() : defaultTitle;
  const finalSignature = signature !== undefined && String(signature).trim() !== ''
    ? String(signature).trim()
    : `${name.trim()} - ${finalTitle}`;

  const finalPassword = password.trim();
  const id = `usr_${crypto.randomUUID().replace(/-/g, '').slice(0, 12)}`;

  const newUser = {
    id,
    name: name.trim(),
    email: cleanEmail,
    password_hash: hashPassword(finalPassword),
    role: finalRole,
    title: finalTitle,
    signature: finalSignature,
    reverse_logistics_type: finalLogistics,
    active: active !== false,
    supplier_id: supplier_id || null,
    carrier_id: carrier_id || null,
    created_at: new Date().toISOString()
  };

  db.insert('users', newUser);

  return res.status(201).json({
    message: 'Usuario cadastrado com sucesso',
    user: sanitizeUser(newUser)
  });
});

// 5. ATUALIZACAO COMPLETA DE USUARIO POR ID
usersRouter.put('/:id', (req, res) => {
  const isSelf = req.user.id === req.params.id;
  const isPrivileged = req.user.role === 'ADMIN';

  if (!isSelf && !isPrivileged) {
    return res.status(403).json({ error: 'Acesso negado para modificar este usuario' });
  }

  const user = db.findById('users', req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'Usuario nao encontrado' });
  }

  const {
    name,
    email,
    role,
    title,
    signature,
    reverse_logistics_type,
    active,
    password,
    supplier_id,
    carrier_id
  } = req.body;

  const updates = {};

  if (name && name.trim()) updates.name = name.trim();

  if (email && email.trim()) {
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail !== user.email.toLowerCase()) {
      const duplicate = db.findOne('users', u => u.id !== user.id && u.email.toLowerCase() === cleanEmail);
      if (duplicate) {
        return res.status(400).json({ error: 'E-mail ja esta sendo utilizado por outro usuario.' });
      }
      updates.email = cleanEmail;
    }
  }

  if (title !== undefined) updates.title = String(title).trim();
  if (signature !== undefined) updates.signature = String(signature).trim();

  if (reverse_logistics_type) {
    updates.reverse_logistics_type = reverse_logistics_type === 'TRANSPORTADORA_RETIRA'
      ? 'TRANSPORTADORA_RETIRA'
      : 'DISTRIBUIDOR_ENVIA';
  }

  if (isPrivileged) {
    if (role) updates.role = role;
    if (typeof active === 'boolean') updates.active = active;
    if (supplier_id !== undefined) updates.supplier_id = supplier_id || null;
    if (carrier_id !== undefined) updates.carrier_id = carrier_id || null;
    const resultingRole = updates.role || user.role;
    const resultingSupplier = updates.supplier_id !== undefined ? updates.supplier_id : user.supplier_id;
    if (resultingRole === 'FORNECEDOR' && !db.findById('suppliers', resultingSupplier)) {
      return res.status(400).json({ error: 'Selecione uma filial cadastrada para o distribuidor.' });
    }
    if (resultingRole === 'TRANSPORTADORA' && !db.findById('carriers', updates.carrier_id !== undefined ? updates.carrier_id : user.carrier_id)) {
      return res.status(400).json({ error: 'Selecione uma transportadora cadastrada.' });
    }
  }

  if (password && password.trim()) {
    if (password.trim().length < 12) return res.status(400).json({ error: 'A senha deve ter pelo menos 12 caracteres.' });
    updates.password_hash = hashPassword(password.trim());
    updates.auth_version = Number(user.auth_version || 0) + 1;
  }

  if (updates.role !== undefined || updates.active !== undefined || updates.supplier_id !== undefined || updates.carrier_id !== undefined) {
    updates.auth_version = Number(user.auth_version || 0) + 1;
  }

  const updated = db.update('users', user.id, updates);

  return res.json({
    message: 'Usuario atualizado com sucesso',
    user: sanitizeUser(updated)
  });
});

// 6. TOGGLE STATUS (ATIVAR / DESATIVAR USUARIO)
usersRouter.post('/:id/toggle-status', authorizeRoles('ADMIN'), (req, res) => {
  const user = db.findById('users', req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'Usuario nao encontrado' });
  }

  if (user.id === req.user.id && user.active !== false) {
    return res.status(400).json({ error: 'Nao e permitido desativar a sua propria conta ativa em uso.' });
  }

  const newStatus = user.active === false;
  const updated = db.update('users', user.id, { active: newStatus, auth_version: Number(user.auth_version || 0) + 1 });

  return res.json({
    message: `Usuario ${newStatus ? 'ativado' : 'desativado'} com sucesso`,
    user: sanitizeUser(updated),
    active: newStatus
  });
});
