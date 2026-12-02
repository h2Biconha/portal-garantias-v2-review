import express from 'express';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { XMLParser } from 'fast-xml-parser';
import { CONFIG } from '../config.js';
import { db } from '../db/database.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = process.env.UPLOAD_DIR || (process.env.VERCEL
  ? '/tmp/uploads'
  : path.join(__dirname, '../private_uploads'));

// Assegura existencia do diretorio de upload local
try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
} catch (_err) {
  // Ignora falha em ambiente serverless read-only
}

// Configuracao do Multer Storage com nomes unicos e limpos
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const cleanName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}-${cleanName}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    const allowedMime = new Set([
      'application/pdf', 'application/xml', 'text/xml', 'text/csv',
      'image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime'
    ]);
    const ext = path.extname(file.originalname || '').toLowerCase();
    const allowedExt = new Set(['.pdf', '.xml', '.csv', '.jpg', '.jpeg', '.png', '.webp', '.mp4', '.mov']);
    if (!allowedExt.has(ext) || (!allowedMime.has(file.mimetype) && file.mimetype !== 'application/octet-stream')) {
      return cb(new Error('Tipo de arquivo nao permitido. Envie PDF, XML, CSV, imagem ou video autorizado.'));
    }
    cb(null, true);
  },
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB (fotos, videos, laudos, PDFs e XMLs)
  }
});

function hasValidFileSignature(file) {
  const fd = fs.openSync(file.path, 'r');
  try {
    const head = Buffer.alloc(16);
    const bytes = fs.readSync(fd, head, 0, head.length, 0);
    const b = head.subarray(0, bytes);
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (['.jpg', '.jpeg'].includes(ext)) return b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    if (ext === '.png') return b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    if (ext === '.webp') return b.length >= 12 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP';
    if (ext === '.pdf') return b.toString('ascii', 0, 5) === '%PDF-';
    if (['.mp4', '.mov'].includes(ext)) return b.length >= 8 && b.toString('ascii', 4, 8) === 'ftyp';
    if (ext === '.xml') return b.toString('utf8').replace(/^\uFEFF/, '').trimStart().startsWith('<');
    if (ext === '.csv') return !b.includes(0) && !b.toString('utf8').includes('\uFFFD');
    return false;
  } finally {
    fs.closeSync(fd);
  }
}

function processFileSafely(file, req) {
  if (!hasValidFileSignature(file)) {
    fs.unlink(file.path, () => {});
    throw new Error('Conteudo nao corresponde ao tipo de arquivo declarado.');
  }
  return processUploadedFile(file, req).catch(err => {
    fs.unlink(file.path, () => {});
    throw err;
  });
}

export const uploadRouter = express.Router();
// Nenhum arquivo pode ser enviado anonimamente.
uploadRouter.use(authenticate);

// Middleware flexivel para POST /api/upload (array 'files' ou single 'file')
const uploadFields = upload.fields([
  { name: 'file', maxCount: 1 },
  { name: 'files', maxCount: 10 }
]);

/**
 * Persiste o arquivo localmente e registra o acesso autenticado no catálogo de arquivos.
 */
async function processUploadedFile(file, req = null) {
  let fileUrl = `/uploads/${file.filename}`;

  const fileInfo = {
    url: fileUrl,
    filename: file.filename,
    originalname: file.originalname,
    size: file.size,
    mimetype: file.mimetype
  };
  const warrantyId = req?.body?.warranty_id || req?.body?.warrantyId || null;
  if (warrantyId) {
    const warranty = db.findById('warranties', warrantyId) || db.findOne('warranties', w => w.protocol === warrantyId);
    if (!warranty) throw new Error('Garantia vinculada nao encontrada.');
    if (req.user.role === 'FORNECEDOR' && warranty.supplier_id !== req.user.supplier_id) throw new Error('Garantia nao encontrada.');
    if (req.user.role === 'TRANSPORTADORA' && ![warranty.carrier_id, warranty.delivery_carrier_id, warranty.return_carrier_id].includes(req.user.carrier_id)) throw new Error('Garantia nao encontrada.');
    if (req.user.role === 'TRANSPORTADORA' && !['COMPROVANTE_COLETA', 'COMPROVANTE_ENTREGA'].includes(req.body.purpose)) throw new Error('Tipo de arquivo nao autorizado para transportadora.');
    if (!['FORNECEDOR', 'TRANSPORTADORA', 'ANALISTA_QUALIDADE', 'ADMIN'].includes(req.user.role)) throw new Error('Perfil sem permissao para anexar arquivos.');
    db.insert('file_records', { id: `file_${Date.now()}_${Math.random().toString(36).slice(2)}`, warranty_id: warranty.id, purpose: req.body.purpose || 'EVIDENCIA', filename: file.filename, owner_supplier_id: warranty.supplier_id, owner_carrier_id: warranty.carrier_id || null, created_by: req.user?.id || null, created_at: new Date().toISOString() });
  } else {
    if (!['FORNECEDOR', 'TRANSPORTADORA', 'ANALISTA_QUALIDADE', 'ADMIN'].includes(req.user.role)) throw new Error('Perfil sem permissao para anexar arquivos.');
    db.insert('file_records', { id: `file_${Date.now()}_${Math.random().toString(36).slice(2)}`, warranty_id: null, purpose: req?.body?.purpose || 'ABERTURA', filename: file.filename, owner_supplier_id: req.user?.supplier_id || null, owner_carrier_id: req.user?.carrier_id || null, created_by: req.user?.id || null, created_at: new Date().toISOString() });
  }
  return fileInfo;
}

// 1. UPLOAD DE ARQUIVOS GENERICOS (EVIDENCIAS, LAUDOS, COMPROVANTES, VIDEOS)
uploadRouter.post('/', (req, res) => {
  uploadFields(req, res, async err => {
    if (err) {
      return res.status(400).json({ error: 'Arquivo inválido ou não permitido.' });
    }

    if (req.files && req.files['files'] && req.files['files'].length > 0) {
      let filesInfo;
      try {
        filesInfo = await Promise.all(req.files['files'].map(file => processFileSafely(file, req)));
      } catch (_err) {
        return res.status(404).json({ error: 'Arquivo nao autorizado ou invalido.' });
      }
      return res.json({
        message: 'Upload de multiplos arquivos realizado com sucesso',
        files: filesInfo
      });
    }

    const singleFile = (req.files && req.files['file'] && req.files['file'][0]) || req.file;
    if (singleFile) {
      let fileInfo;
      try { fileInfo = await processFileSafely(singleFile, req); }
      catch (_err) { return res.status(404).json({ error: 'Arquivo nao autorizado ou invalido.' }); }
      return res.json({
        message: 'Upload de arquivo realizado com sucesso',
        ...fileInfo
      });
    }

    return res.status(400).json({ error: 'Nenhum arquivo enviado no corpo da requisicao' });
  });
});

// 2. PARSER E VALIDACAO FISCAL DE XML DE NF-E SEFAZ (COM PERSISTENCIA NO SUPABASE)
uploadRouter.post('/parse-nfe-xml', authorizeRoles('FORNECEDOR', 'ANALISTA_QUALIDADE', 'ADMIN'), upload.single('xml'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Arquivo XML nao fornecido (campo esperado: xml)' });
    }
    if (!hasValidFileSignature(req.file)) {
      fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'O arquivo nao contem um XML valido.' });
    }

    const xmlFilePath = req.file.path;
    const xmlContent = fs.readFileSync(xmlFilePath, 'utf8');

    const fileUrl = `/uploads/${req.file.filename}`;

    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '@_',
      parseTagValue: true,
      trimValues: true
    });

    const parsed = parser.parse(xmlContent);

    // Localizar noh da NFe (pode estar na raiz <NFe> ou envelopado em <nfeProc>)
    const nfe = parsed.nfeProc ? parsed.nfeProc.NFe : parsed.NFe;
    if (!nfe || !nfe.infNFe) {
      fs.unlink(xmlFilePath, () => {});
      return res.status(400).json({
        error: 'Estrutura de XML invalida: tag <infNFe> nao encontrada',
        valid: false
      });
    }

    const infNFe = nfe.infNFe;
    const ide = infNFe.ide || {};
    const emit = infNFe.emit || {};
    const dest = infNFe.dest || {};

    // Extracao da Chave de Acesso (44 digitos)
    let chNFe = '';
    if (infNFe['@_Id']) {
      chNFe = String(infNFe['@_Id']).replace(/^NFe/, '');
    } else if (parsed.nfeProc?.protNFe?.infProt?.chNFe) {
      chNFe = String(parsed.nfeProc.protNFe.infProt.chNFe);
    }

    // Extracao dos Itens (<det>)
    let detList = [];
    if (Array.isArray(infNFe.det)) {
      detList = infNFe.det;
    } else if (infNFe.det) {
      detList = [infNFe.det];
    }

    const firstItem = detList[0]?.prod || {};

    // Dados essenciais extraidos
    const extractedData = {
      nNF: String(ide.nNF || ''),
      dhEmi: String(ide.dhEmi || ide.dEmi || ''),
      chNFe: chNFe,
      emit: {
        CNPJ: String(emit.CNPJ || ''),
        xNome: String(emit.xNome || ''),
        UF: String(emit.enderEmit?.UF || '')
      },
      dest: {
        CNPJ: String(dest.CNPJ || ''),
        xNome: String(dest.xNome || '')
      },
      itemCount: detList.length,
      product: {
        cProd: String(firstItem.cProd || ''),
        xProd: String(firstItem.xProd || ''),
        CFOP: String(firstItem.CFOP || ''),
        vUnCom: Number(firstItem.vUnCom || 0),
        qCom: Number(firstItem.qCom || 0)
      },
      fileUrl: fileUrl,
      filename: req.file.filename
    };

    // Validacao das Regras Fiscais BorgWarner Itatiba
    const validationErrors = [];

    // 1. Destinatario deve ser BorgWarner Itatiba (61.881.058/0001-86)
    const cleanDestCnpj = extractedData.dest.CNPJ.replace(/\D/g, '');
    const cleanBwCnpj = CONFIG.BORGWARNER.CNPJ.replace(/\D/g, '');
    if (cleanDestCnpj !== cleanBwCnpj) {
      validationErrors.push(
        `CNPJ de destino (${extractedData.dest.CNPJ || 'vazio'}) nao corresponde a BorgWarner Itatiba (${CONFIG.BORGWARNER.CNPJ}).`
      );
    }

    // 2. Volume unitario estrito: exatamente 1 item na NF
    if (extractedData.itemCount !== 1) {
      validationErrors.push(
        `A NF-e contem ${extractedData.itemCount} itens. A politica BorgWarner exige estritamente 1 item por NF de garantia.`
      );
    } else if (extractedData.product.qCom !== 1) {
      validationErrors.push(
        `A quantidade do item e ${extractedData.product.qCom}. E permitido apenas 1 volume por solicitacao de garantia.`
      );
    }

    // 3. CFOP deve ser 5949 (SP) ou 6949 (Interestadual)
    const cfop = extractedData.product.CFOP.trim();
    if (cfop !== '5949' && cfop !== '6949') {
      validationErrors.push(
        `CFOP ${cfop} invalido para remessa de garantia. Utilize obrigatoriamente 5949 (SP) ou 6949 (Interestadual).`
      );
    }

    // 4. Valor unitario > 0
    if (extractedData.product.vUnCom <= 0) {
      validationErrors.push(
        `Valor unitario do produto (vUnCom: ${extractedData.product.vUnCom}) deve ser maior que zero.`
      );
    }

    const isValid = validationErrors.length === 0;

    if (isValid) {
      db.insert('file_records', {
        id: `file_${crypto.randomUUID()}`,
        warranty_id: null,
        purpose: 'NF_XML_VALIDATION',
        filename: req.file.filename,
        owner_supplier_id: req.user.supplier_id || null,
        created_by: req.user.id,
        created_at: new Date().toISOString()
      });
    } else {
      fs.unlink(xmlFilePath, () => {});
    }

    return res.json({
      valid: isValid,
      validationErrors,
      data: extractedData
    });
  } catch (err) {
    if (req.file?.path) fs.unlink(req.file.path, () => {});
    return res.status(500).json({
      error: 'Falha no processamento do arquivo XML da NF-e',
      details: process.env.NODE_ENV === 'production' ? undefined : err.message
    });
  }
});

// 3. UPLOAD DE NOTA FISCAL (NF-E / CT-E / PDF / XML) COM PERSISTENCIA NO SUPABASE
uploadRouter.post('/upload-nf', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'Nenhum arquivo de NF enviado (campo esperado: file)' });
    }
    const processed = await processFileSafely(file, req);
    return res.json({
      message: 'Nota fiscal enviada com sucesso',
      ...processed
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro no processamento da NF.' });
  }
});

// 4. VINCULO DE NOTA FISCAL (COMPATIVEL COM ROTAS DO DISTRIBUIDOR)
uploadRouter.post('/vincular-nf', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'Nenhum arquivo de NF enviado (campo esperado: file)' });
    }
    const processed = await processFileSafely(file, req);
    return res.json({
      message: 'Nota fiscal vinculada com sucesso',
      ...processed
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao vincular NF.' });
  }
});

// 5. GERACAO DE URL PRE-ASSINADA PARA UPLOAD DIRETO NO SUPABASE STORAGE (SEM PASSAR PELA VERCEL)
uploadRouter.post('/presign', (_req, res) => {
  return res.status(503).json({ error: 'Upload direto desativado ate a configuracao de armazenamento privado com autorizacao de leitura.' });
});
