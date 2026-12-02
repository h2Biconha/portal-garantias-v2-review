import assert from 'node:assert/strict';
import ExcelJS from 'exceljs';
import { app } from './server.js';

const server = app.listen(3198);
const base = 'http://localhost:3198';
async function json(path, method = 'GET', body, token) {
  const response = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: response.status, data: await response.json() };
}
async function file(name, contents, token) {
  const form = new FormData(); form.append('file', new Blob([contents]), name);
  const response = await fetch(base + '/api/suppliers/import', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form });
  return { status: response.status, data: await response.json() };
}
const header = ['cnpj','company_name','trade_name','state','city','address','contact_name','contact_email','contact_phone'];
const a = ['11222333000144','Distribuidor A','Filial SP','SP','Itatiba','Rua 1','Ana','ana@example.com','11999999999'];
const b = ['11222333000225','Distribuidor A','Filial RJ','RJ','Rio de Janeiro','Rua 2','Bia','bia@example.com','21999999999'];
const c = ['11222333000306','Distribuidor A','Filial MG','MG','Belo Horizonte','Rua 3','Caio','caio@example.com','31999999999'];
try {
  const login = await json('/api/auth/login','POST',{ email: 'admin@borgwarner.com', password: '123456' });
  assert.equal(login.status,200); const token = login.data.token;
  assert.equal((await json('/api/suppliers')).status,401);
  assert.equal((await json('/api/suppliers','GET',null,token)).data.total,0);
  const direct = await json('/api/suppliers','POST',Object.fromEntries(header.map((key,i)=>[key,a[i]])),token);
  assert.equal(direct.status,201);
  const userBefore = await json('/api/users','POST',{name:'Operador',email:'operador@example.com',password:'abcdef',role:'FORNECEDOR'},token);
  assert.equal(userBefore.status,400);
  const csv = [header.join(';'),b.join(';')].join('\r\n');
  assert.equal((await file('filiais.csv',csv,token)).status,201);
  const workbook = new ExcelJS.Workbook(); const sheet = workbook.addWorksheet('Filiais'); sheet.addRow(header); sheet.addRow(c);
  const xlsx = await workbook.xlsx.writeBuffer();
  assert.equal((await file('filiais.xlsx',xlsx,token)).status,201);
  const duplicate = await file('repetida.csv',csv,token);
  assert.equal(duplicate.status,422);
  const list = await json('/api/suppliers','GET',null,token);
  assert.equal(list.data.total,3);
  const user = await json('/api/users','POST',{name:'Operador',email:'operador@example.com',password:'abcdef',role:'FORNECEDOR',supplier_id:direct.data.supplier.id},token);
  assert.equal(user.status,201); assert.equal(user.data.user.supplier_id,direct.data.supplier.id);
  const carrierData = { cnpj: '33444555000166', company_name: 'Transportadora Teste Ltda', trade_name: 'Transporte Teste', contact_email: 'logistica@example.com', contact_phone: '11988888888' };
  const carrier = await json('/api/carriers','POST',carrierData,token);
  assert.equal(carrier.status,201);
  assert.equal((await json('/api/carriers','GET',null,token)).data.total,1);
  assert.equal((await json('/api/carriers','POST',carrierData,token)).status,409);
  const carrierUser = await json('/api/users','POST',{name:'Motorista',email:'motorista@example.com',password:'abcdef',role:'TRANSPORTADORA',carrier_id:carrier.data.carrier.id},token);
  assert.equal(carrierUser.status,201);
  const assigned = await json(`/api/suppliers/${direct.data.supplier.id}`,'PUT',{default_carrier_id:carrier.data.carrier.id},token);
  assert.equal(assigned.status,200);
  assert.equal(assigned.data.supplier.default_carrier_id,carrier.data.carrier.id);
  console.log('Cadastro de filiais, CSV, XLSX, transportadora e vínculos de usuários: OK');
} finally { await new Promise(resolve => server.close(resolve)); }
