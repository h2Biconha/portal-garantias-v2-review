import assert from 'node:assert/strict';
import { app } from './server.js';
import { runSeed } from './db/seed.js';

runSeed(false);
const server = app.listen(3197);
const base = 'http://localhost:3197';

async function post(path, token, body) {
  const response = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body)
  });
  return { status: response.status, data: await response.json() };
}

async function upload(path, token, filename, contents, type) {
  const form = new FormData();
  form.append(path.endsWith('parse-nfe-xml') ? 'xml' : 'file', new Blob([contents], { type }), filename);
  const response = await fetch(base + path, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form });
  return { status: response.status, data: await response.json() };
}

try {
  const supplierLogin = await post('/api/auth/login', null, { email: 'contato@distribuidorapaulista.com.br', password: '123456' });
  const qualityLogin = await post('/api/auth/login', null, { email: 'rafael.nunes@borgwarner.com', password: '123456' });
  assert.equal(supplierLogin.status, 200);
  assert.equal(qualityLogin.status, 200);
  const supplierToken = supplierLogin.data.token;
  const qualityToken = qualityLogin.data.token;
  const today = new Date().toISOString().slice(0, 10);
  const key = `test-opening-fiscal-${Date.now()}`;
  const warranty = {
    idempotency_key: key,
    product_line: 'THERMAL', product_type: 'EMBREAGEM_VISCOSA', part_number: 'BW-THERM-TEST',
    applicant_name: 'Responsável Teste', customer_name: 'Distribuidora Paulista Ltda',
    customer_cnpj: '11.222.333/0001-44', sales_invoice_number: 'VENDA-TESTE',
    purchase_invoice_number: 'COMPRA-TESTE', purchase_invoice_date: today,
    sales_invoice_date: today, claimed_defect_code: 'FA', claimed_notes: 'Falha de teste'
  };
  assert.equal((await post('/api/fornecedor/warranties', supplierToken, warranty)).status, 400);
  const created = await post('/api/fornecedor/warranties', supplierToken, {
    ...warranty, disassembly_acknowledged: true, disassembly_acknowledged_by: 'Responsável Teste'
  });
  assert.equal(created.status, 201);
  assert.equal(created.data.warranty.serial_number, 'N/A');
  const id = created.data.warranty.id;
  const duplicate = await post('/api/fornecedor/warranties', supplierToken, {
    ...warranty, disassembly_acknowledged: true, disassembly_acknowledged_by: 'Responsável Teste'
  });
  assert.equal(duplicate.status, 200);
  assert.equal(duplicate.data.protocol, created.data.protocol);

  const nfPath = `/api/fornecedor/warranties/${id}/upload-nf`;
  assert.equal((await post(nfPath, supplierToken, {})).status, 409);
  assert.equal((await post(`/api/fornecedor/warranties/${id}/upload-previa-nf`, supplierToken, {
    invoice_preview_total_value: 4200, invoice_preview_total_taxes: 600, invoice_preview_ipi_value: 100, invoice_preview_icms_value: 500
  })).status, 400);
  const previewFile = await upload('/api/upload', supplierToken, 'previa.pdf', '%PDF-1.4\n%%EOF', 'application/pdf');
  assert.equal(previewFile.status, 200);
  const preview = await post(`/api/fornecedor/warranties/${id}/upload-previa-nf`, supplierToken, {
    invoice_preview_url: previewFile.data.url, invoice_preview_total_value: 4200,
    invoice_preview_total_taxes: 600, invoice_preview_ipi_value: 100, invoice_preview_icms_value: 500
  });
  assert.equal(preview.status, 200);
  assert.equal((await post(`/api/qualidade/warranties/${id}/validar-previa-nf`, qualityToken, { decision: 'APROVAR' })).status, 200);

  const xml = `<?xml version="1.0"?><NFe><infNFe Id="NFe${'1'.repeat(44)}"><ide><nNF>5544</nNF></ide><emit><CNPJ>11222333000144</CNPJ><enderEmit><UF>SP</UF></enderEmit></emit><dest><CNPJ>61881058000186</CNPJ></dest><det><prod><cProd>BW-THERM-TEST</cProd><CFOP>5949</CFOP><qCom>1</qCom><vUnCom>4200</vUnCom></prod></det></infNFe></NFe>`;
  const xmlFile = await upload('/api/upload/parse-nfe-xml', supplierToken, 'nf.xml', xml, 'application/xml');
  assert.equal(xmlFile.status, 200);
  assert.equal(xmlFile.data.valid, true);
  const danfe = await upload('/api/upload', supplierToken, 'danfe.pdf', '%PDF-1.4\n%%EOF', 'application/pdf');
  assert.equal(danfe.status, 200);
  assert.equal((await post(nfPath, supplierToken, { warranty_invoice_number: '5544' })).status, 400);
  const official = await post(nfPath, supplierToken, {
    warranty_invoice_number: '5544', warranty_invoice_date: today, warranty_invoice_cfop: '5949',
    warranty_invoice_recipient_cnpj: '61.881.058/0001-86', warranty_invoice_items_count: 1,
    warranty_invoice_unit_price: 4200, warranty_invoice_key: '1'.repeat(44),
    warranty_invoice_url: danfe.data.url, warranty_invoice_xml_url: xmlFile.data.data.fileUrl,
    status: 'NF_APROVADA'
  });
  assert.equal(official.status, 200);
  assert.equal(official.data.warranty.status, 'NF_PENDENTE');
  const fiscal = await post(`/api/qualidade/warranties/${id}/validar-fiscal`, qualityToken, { decision: 'APROVAR' });
  assert.equal(fiscal.status, 200);
  assert.equal(fiscal.data.warranty.status, 'NF_APROVADA');
  console.log('Abertura, aceite, idempotência, prévia, XML, DANFE e NF oficial: OK');
} finally {
  await new Promise(resolve => server.close(resolve));
}
