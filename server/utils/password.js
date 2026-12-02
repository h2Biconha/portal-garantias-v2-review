import crypto from 'node:crypto';

/**
 * Utilitario de criptografia de senhas para o Portal BorgWarner.
 * Utiliza scrypt nativo com salt aleatorio de 16 bytes e derivacao de 64 bytes.
 */

export function hashPassword(password) {
  if (typeof password !== 'string') {
    throw new TypeError('A senha deve ser uma string');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
}

export function verifyPassword(password, storedHash) {
  if (typeof password !== 'string' || typeof storedHash !== 'string') {
    return false;
  }

  try {
    const parts = storedHash.split(':');
    if (parts.length !== 2) {
      return false;
    }
    const [salt, key] = parts;
    if (!/^[a-f\d]{32}$/i.test(salt) || !/^[a-f\d]{128}$/i.test(key)) return false;

    const keyBuffer = Buffer.from(key, 'hex');
    const derivedKey = crypto.scryptSync(password, salt, 64);

    if (derivedKey.length !== keyBuffer.length) {
      return false;
    }

    return crypto.timingSafeEqual(derivedKey, keyBuffer);
  } catch {
    return false;
  }
}
