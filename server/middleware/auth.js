import jwt from 'jsonwebtoken';
import { CONFIG } from '../config.js';
import { db } from '../db/database.js';

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  const cookies = (req.headers.cookie || '')
    .split(';')
    .map(part => part.trim())
    .reduce((out, part) => {
      const separator = part.indexOf('=');
      if (separator > 0) out[part.slice(0, separator)] = part.slice(separator + 1);
      return out;
    }, {});
  const documentCookie = cookies.bw_document_access || null;
  const sessionCookie = cookies.bw_session || null;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const token = bearerToken || sessionCookie || documentCookie;
  if (!token) {
    return res.status(401).json({ error: 'Token de autenticação não fornecido ou inválido' });
  }

  try {
    const decoded = jwt.verify(token, CONFIG.JWT_SECRET);
    if (decoded.token_use === 'document') {
      const fullPath = `${req.baseUrl || ''}${req.path || ''}`;
      const laudoMatch = fullPath.match(/\/api\/warranties\/([^/]+)\/laudo\/?$/);
      const uploadMatch = fullPath.match(/\/uploads\/([^/]+)\/?$/);
      let requestedWarrantyId = null;
      if (laudoMatch) {
        try { requestedWarrantyId = decodeURIComponent(laudoMatch[1]); } catch (_err) {}
      }
      if (!['GET', 'HEAD'].includes(req.method) || (!laudoMatch && !uploadMatch)
        || (laudoMatch && requestedWarrantyId !== decoded.warranty_id)) {
        return res.status(401).json({ error: 'Sessão restrita à visualização de documentos.' });
      }
    } else if (!bearerToken && !sessionCookie) {
      return res.status(401).json({ error: 'Sessão de documento inválida.' });
    } else if (!bearerToken && sessionCookie && !['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
      const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3001,http://127.0.0.1:3001,http://localhost:3100,http://127.0.0.1:3100,http://localhost:3101,http://127.0.0.1:3101')
        .split(',').map(origin => origin.trim()).filter(Boolean);
      if (!allowedOrigins.includes(req.headers.origin) || req.headers['x-csrf-guard'] !== '1') {
        return res.status(403).json({ error: 'Validação de origem da sessão falhou.' });
      }
    }
    const user = db.findById('users', decoded.id);
    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado na base' });
    }
    if (user.active === false) {
      return res.status(403).json({ error: 'Usuário inativo' });
    }
    if (Number(decoded.auth_version || 0) !== Number(user.auth_version || 0)) {
      return res.status(401).json({ error: 'Sessao revogada. Entre novamente.' });
    }
    req.user = user;
    req.auth = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token expirado ou inválido' });
  }
}

export function authenticateHeaderOrQuery(req, res, next) {
  // Tokens in URLs leak through browser history, proxy logs, and referrer headers.
  return authenticate(req, res, next);
}

export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Usuário não autenticado' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Acesso negado para o seu perfil de usuário',
        userRole: req.user.role,
        requiredRoles: allowedRoles
      });
    }
    next();
  };
}
