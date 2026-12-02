import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runSeed } from './db/seed.js';
import { db } from './db/database.js';

runSeed(false);
const publicDir = path.dirname(fileURLToPath(new URL('./public/app.js', import.meta.url)));
const frontendSource = fs.readFileSync(path.join(publicDir, 'app.js'), 'utf8');
assert.equal(frontendSource.includes('?token='), false, 'Frontend não deve colocar tokens de sessão em URLs');
assert.equal(frontendSource.includes("localStorage.setItem('bw_token'"), false, 'Frontend não deve persistir JWT no localStorage');
assert.equal(frontendSource.includes("localStorage.getItem('bw_token'"), false, 'Frontend deve restaurar sessão por cookie HttpOnly');
const uploadDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bw-document-auth-'));
process.env.UPLOAD_DIR = uploadDir;
const { app } = await import('./server.js');
const server = app.listen(0, '127.0.0.1');
await new Promise(resolve => server.once('listening', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

try {
  const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'rafael.nunes@borgwarner.com', password: '123456' })
  });
  assert.equal(loginResponse.status, 200, 'Analista de teste deve autenticar');
  const { token } = await loginResponse.json();
  const sessionSetCookie = loginResponse.headers.get('set-cookie') || '';
  assert.match(sessionSetCookie, /HttpOnly/i);
  assert.match(sessionSetCookie, /SameSite=Strict/i);
  assert.match(sessionSetCookie, /Max-Age=604800/i);
  const loginCookie = sessionSetCookie.split(';', 1)[0];
  assert.match(loginCookie, /^bw_session=/);

  const cookieProfileResponse = await fetch(`${baseUrl}/api/auth/me`, { headers: { Cookie: loginCookie } });
  assert.equal(cookieProfileResponse.status, 200, 'Sessão HttpOnly deve restaurar o login após recarregar a página');
  const csrfRejected = await fetch(`${baseUrl}/api/auth/me/profile`, {
    method: 'PUT',
    headers: { Cookie: loginCookie, Origin: 'http://localhost:3001', 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'QA sem CSRF' })
  });
  assert.equal(csrfRejected.status, 403, 'Alteração com cookie deve exigir proteção contra CSRF');
  const csrfAccepted = await fetch(`${baseUrl}/api/auth/me/profile`, {
    method: 'PUT',
    headers: { Cookie: loginCookie, Origin: 'http://localhost:3001', 'X-CSRF-Guard': '1', 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'QA com CSRF' })
  });
  assert.equal(csrfAccepted.status, 200, 'Origem autorizada com cabeçalho CSRF deve permitir a alteração');

  const sessionResponse = await fetch(`${baseUrl}/api/auth/document-session`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ warranty_id: db.find('warranties')[0].id })
  });
  assert.equal(sessionResponse.status, 200, 'Sessão temporária de documento deve ser criada');
  const setCookie = sessionResponse.headers.get('set-cookie') || '';
  assert.match(setCookie, /bw_document_access=/);
  assert.match(setCookie, /HttpOnly/i);
  assert.match(setCookie, /SameSite=Strict/i);
  assert.match(setCookie, /Max-Age=300/i);
  const cookie = setCookie.split(';', 1)[0];

  const warranty = db.find('warranties')[0];
  const otherWarranty = db.find('warranties')[1];
  const laudoResponse = await fetch(`${baseUrl}/api/warranties/${encodeURIComponent(warranty.id)}/laudo`, {
    headers: { Cookie: cookie }
  });
  assert.equal(laudoResponse.status, 200, 'Cookie deve autorizar somente leitura de laudo');
  assert.equal(laudoResponse.headers.get('x-frame-options'), 'SAMEORIGIN', 'Laudo deve poder abrir no iframe da própria aplicação');
  assert.match(await laudoResponse.text(), /Form PIG/);

  const otherLaudoResponse = await fetch(`${baseUrl}/api/warranties/${encodeURIComponent(otherWarranty.id)}/laudo`, {
    headers: { Cookie: cookie }
  });
  assert.equal(otherLaudoResponse.status, 401, 'Cookie de documento deve ficar restrito à garantia autorizada');

  const protectedFile = 'protected-document-fixture.pdf';
  const otherFile = 'other-document-fixture.pdf';
  fs.writeFileSync(path.join(uploadDir, protectedFile), 'private-file');
  fs.writeFileSync(path.join(uploadDir, otherFile), 'other-private-file');
  db.insert('file_records', { id: 'file_doc_auth_1', warranty_id: warranty.id, purpose: 'NF', filename: protectedFile, owner_supplier_id: warranty.supplier_id });
  db.insert('file_records', { id: 'file_doc_auth_2', warranty_id: otherWarranty.id, purpose: 'NF', filename: otherFile, owner_supplier_id: otherWarranty.supplier_id });
  const sameWarrantyFile = await fetch(`${baseUrl}/uploads/${protectedFile}`, { headers: { Cookie: cookie } });
  assert.equal(sameWarrantyFile.status, 200, 'Cookie deve carregar anexo da mesma garantia');
  assert.equal(sameWarrantyFile.headers.get('cache-control'), 'private, no-store', 'Anexos privados não devem ser armazenados em cache');
  const otherWarrantyFile = await fetch(`${baseUrl}/uploads/${otherFile}`, { headers: { Cookie: cookie } });
  assert.equal(otherWarrantyFile.status, 404, 'Cookie não deve acessar anexo de outra garantia');

  const supplierWarranty = db.findOne('warranties', item => item.supplier_id === 'sup_0001');
  assert.ok(supplierWarranty, 'Fixture de garantia do fornecedor deve existir');
  const foreignWarranty = {
    ...supplierWarranty,
    id: 'warranty_doc_auth_foreign',
    protocol: 'BW-2099-9999',
    supplier_id: 'sup_0002'
  };
  db.insert('warranties', foreignWarranty);
  const supplierLogin = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'contato@distribuidorapaulista.com.br', password: '123456' })
  });
  const supplierSession = await supplierLogin.json();
  const deniedDocumentSession = await fetch(`${baseUrl}/api/auth/document-session`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${supplierSession.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ warranty_id: foreignWarranty.id })
  });
  assert.equal(deniedDocumentSession.status, 404, 'Fornecedor não deve obter sessão para garantia de outro tenant');
  const allowedDocumentSession = await fetch(`${baseUrl}/api/auth/document-session`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${supplierSession.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ warranty_id: supplierWarranty.id })
  });
  assert.equal(allowedDocumentSession.status, 200, 'Fornecedor deve obter sessão somente para sua garantia');

  const logoutResponse = await fetch(`${baseUrl}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: loginCookie, Origin: 'http://localhost:3001', 'X-CSRF-Guard': '1', 'Content-Type': 'application/json' },
    body: '{}'
  });
  assert.equal(logoutResponse.status, 204, 'Logout deve revogar os cookies de sessão');
  assert.match(logoutResponse.headers.get('set-cookie') || '', /Expires=Thu, 01 Jan 1970/i);

  const apiResponse = await fetch(`${baseUrl}/api/users`, { headers: { Cookie: cookie } });
  assert.equal(apiResponse.status, 401, 'Cookie de documento não deve autorizar chamadas da API');

  const queryTokenResponse = await fetch(`${baseUrl}/api/warranties/${encodeURIComponent(warranty.id)}/laudo?token=${encodeURIComponent(token)}`);
  assert.equal(queryTokenResponse.status, 401, 'JWT de sessão não deve ser aceito na URL');

  const clearResponse = await fetch(`${baseUrl}/api/auth/document-session`, { method: 'DELETE' });
  assert.equal(clearResponse.status, 204, 'Sessão temporária deve poder ser removida');
  assert.match(clearResponse.headers.get('set-cookie') || '', /Expires=Thu, 01 Jan 1970/i);

  console.log('[SUCESSO] Sessão de documento curta, HttpOnly, isolada e sem JWT na URL validada.');
} finally {
  await new Promise(resolve => server.close(resolve));
  const tempRoot = path.resolve(os.tmpdir());
  if (path.dirname(path.resolve(uploadDir)) === tempRoot && path.basename(uploadDir).startsWith('bw-document-auth-')) {
    fs.rmSync(uploadDir, { recursive: true, force: true });
  }
}
