import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONFIG } from './config.js';
import { runSeed } from './db/seed.js';
import crypto from 'node:crypto';
import { hashPassword } from './utils/password.js';
import { db } from './db/database.js';
import { authRouter } from './routes/auth.js';
import { fornecedorRouter } from './routes/fornecedor.js';
import { qualidadeRouter } from './routes/qualidade.js';
import { transportadoraRouter } from './routes/transportadora.js';
import { warrantiesRouter } from './routes/warranties.js';
import { uploadRouter } from './routes/upload.js';
import { usersRouter } from './routes/users.js';
import { suppliersRouter } from './routes/suppliers.js';
import { carriersRouter } from './routes/carriers.js';
import { authenticate } from './middleware/auth.js';
import {
  generatePlaquetaSvg,
  generateTurboGeralSvg,
  generateContornoMancalSvg,
  generateSuperaquecimentoSvg,
  generateSiliconeRetornoSvg,
  generateSujidadeCompressorSvg,
  generateVistaGeralChraSvg,
  generatePlaquetaHe200vgSvg,
  generateMetrologiaMancalDpSvg,
  generateMetalografiaTrincaDmSvg,
  generateGaleriaOleoConformeSvg,
  generateAtuadorEletronicoDaSvg,
  generateFolgaAxialRelogioSvg,
  generateVazamentoOleoCompressorSvg,
  generateImpactoRotorTurbinaSvg,
  generateEmbreagemViscosaThermalSvg,
  generateVentiladorRupturaPalhetaSvg,
  generateEmbalagemRecebimentoDocasSvg,
  generateFallbackSvg,
  EXAMPLE_DIAGRAMS_CATALOG
} from './services/svgDiagrams.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3001,http://127.0.0.1:3001,http://localhost:3100,http://127.0.0.1:3100,http://localhost:3101,http://127.0.0.1:3101')
  .split(',').map(origin => origin.trim()).filter(Boolean);
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origem nao autorizada pelo CORS'));
} }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'same-origin');
  if (_req.path.startsWith('/api/')) res.setHeader('Cache-Control', 'no-store');
  if (process.env.NODE_ENV === 'production') res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});
app.use((_req, res, next) => {
  const sendJson = res.json.bind(res);
  res.json = function sendJsonAfterPersistence(payload) {
    if (!db.usePostgres || !db.isDirty) return sendJson(payload);
    db.flushAndSync().then(() => sendJson(payload)).catch(err => {
      console.error('[DB] A transação não foi confirmada; resposta de sucesso cancelada.', err.code || err.name || 'DatabaseError');
      if (res.headersSent) return;
      res.statusCode = 503;
      res.setHeader('Cache-Control', 'no-store');
      sendJson({ error: 'A gravação não pôde ser confirmada. Tente novamente ou contate o suporte.' });
    });
    return res;
  };
  next();
});
const rateBuckets = new Map();
app.use((req, res, next) => {
  if (process.env.NODE_ENV === 'test' || !req.path.endsWith('/login')) return next();
  const key = `${req.ip}:login`;
  const now = Date.now();
  const bucket = rateBuckets.get(key) || { start: now, count: 0 };
  if (now - bucket.start > 60_000) { bucket.start = now; bucket.count = 0; }
  bucket.count += 1;
  rateBuckets.set(key, bucket);
  if (rateBuckets.size > 10_000) {
    for (const [ip, item] of rateBuckets) if (now - item.start > 60_000) rateBuckets.delete(ip);
    while (rateBuckets.size > 10_000) rateBuckets.delete(rateBuckets.keys().next().value);
  }
  if (bucket.count > 8) return res.status(429).json({ error: 'Muitas tentativas de login. Aguarde antes de tentar novamente.' });
  next();
});
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Servidor de Evidências Fotográficas e Diagramas Técnicos BorgWarner
app.get('/photos/:filename', (req, res) => {
  const filename = (req.params.filename || '').toLowerCase();
  const pn = req.query.pn || '14879880000';
  const sn = req.query.sn || '2603 A 133561 022';

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');

  if (filename.includes('dp_1') || filename.includes('07_') || filename.includes('chra')) {
    return res.send(generateVistaGeralChraSvg());
  }
  if (filename.includes('dp_2') || filename.includes('08_') || filename.includes('he200vg')) {
    return res.send(generatePlaquetaHe200vgSvg(req.query.pn || '13879880033', req.query.sn || '2603 A 198420 015'));
  }
  if (filename.includes('dp_3') || filename.includes('09_') || filename.includes('metrologia')) {
    return res.send(generateMetrologiaMancalDpSvg());
  }
  if (filename.includes('dp_4') || filename.includes('10_') || filename.includes('metalografia')) {
    return res.send(generateMetalografiaTrincaDmSvg());
  }
  if (filename.includes('dp_5') || filename.includes('11_') || filename.includes('galeria')) {
    return res.send(generateGaleriaOleoConformeSvg());
  }
  if (filename.includes('dp_6') || filename.includes('12_') || filename.includes('atuador')) {
    return res.send(generateAtuadorEletronicoDaSvg());
  }
  if (filename.includes('13_') || filename.includes('folga_axial')) {
    return res.send(generateFolgaAxialRelogioSvg());
  }
  if (filename.includes('14_') || filename.includes('vazamento_oleo')) {
    return res.send(generateVazamentoOleoCompressorSvg());
  }
  if (filename.includes('15_') || filename.includes('impacto_rotor')) {
    return res.send(generateImpactoRotorTurbinaSvg());
  }
  if (filename.includes('16_') || filename.includes('embreagem_viscosa')) {
    return res.send(generateEmbreagemViscosaThermalSvg());
  }
  if (filename.includes('17_') || filename.includes('ventilador')) {
    return res.send(generateVentiladorRupturaPalhetaSvg());
  }
  if (filename.includes('18_') || filename.includes('embalagem_recebimento')) {
    return res.send(generateEmbalagemRecebimentoDocasSvg());
  }
  if (filename.includes('plaqueta') || filename.includes('p2') || filename.includes('02_')) {
    return res.send(generatePlaquetaSvg(pn, sn));
  }
  if (filename.includes('turbo') || filename.includes('p1') || filename.includes('01_')) {
    return res.send(generateTurboGeralSvg());
  }
  if (filename.includes('contorno') || filename.includes('mancal_eixo') || filename.includes('p3') || filename.includes('03_')) {
    return res.send(generateContornoMancalSvg());
  }
  if (filename.includes('superaquecimento') || filename.includes('p4') || filename.includes('04_')) {
    return res.send(generateSuperaquecimentoSvg());
  }
  if (filename.includes('silicone') || filename.includes('p5') || filename.includes('05_')) {
    return res.send(generateSiliconeRetornoSvg());
  }
  if (filename.includes('sujidade') || filename.includes('compressor') || filename.includes('p6') || filename.includes('06_')) {
    return res.send(generateSujidadeCompressorSvg());
  }

  const catalogHit = EXAMPLE_DIAGRAMS_CATALOG.find(
    (entry) => filename.includes(entry.filename) || entry.legacyNames.some((leg) => filename === leg.toLowerCase())
  );
  if (catalogHit) {
    return res.send(catalogHit.renderSvg());
  }

  return res.send(generateFallbackSvg(filename, pn, sn));
});

// Servir frontend estático da pasta public sem cache de navegador
const staticOptions = {
  etag: false,
  lastModified: false,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
};
app.use(express.static(path.join(__dirname, 'public'), staticOptions));
app.use('/garantiabw', express.static(path.join(__dirname, 'public'), staticOptions));

// Healthcheck e Metadados do Sistema
app.get(['/api/health', '/garantiabw/api/health'], (req, res) => {
  res.json({
    status: 'online',
    system: 'Portal de Garantias BorgWarner do Brasil',
    plant: CONFIG.BORGWARNER.ADDRESS,
    suppliersCount: db.count('suppliers'),
    warrantiesCount: db.count('warranties'),
    timestamp: new Date().toISOString()
  });
});

// Roteamento Modular
app.use(['/api/auth', '/garantiabw/api/auth'], authRouter);
app.use(['/api/fornecedor', '/garantiabw/api/fornecedor'], fornecedorRouter);
app.use(['/api/qualidade', '/garantiabw/api/qualidade'], qualidadeRouter);
app.use(['/api/transportadora', '/garantiabw/api/transportadora'], transportadoraRouter);
app.use(['/api/warranties', '/garantiabw/api/warranties'], warrantiesRouter);
app.use(['/api/upload', '/garantiabw/api/upload'], uploadRouter);
app.use(['/api/users', '/garantiabw/api/users'], usersRouter);
app.use(['/api/suppliers', '/garantiabw/api/suppliers'], suppliersRouter);
app.use(['/api/carriers', '/garantiabw/api/carriers'], carriersRouter);
const uploadsPath = process.env.UPLOAD_DIR || (process.env.VERCEL
  ? '/tmp/uploads'
  : path.join(__dirname, 'private_uploads'));
// Arquivos de evidência não são públicos: exigem sessão autenticada.
app.get(['/uploads/:filename', '/garantiabw/uploads/:filename'], authenticate, (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  const filename = path.basename(req.params.filename);
  const record = db.findOne('file_records', f => f.filename === filename);
  if (!record) return res.status(404).send('Arquivo nao encontrado');
  if (req.auth?.token_use === 'document' && (!record || record.warranty_id !== req.auth.warranty_id)) {
    return res.status(404).send('Arquivo nao encontrado');
  }
  if (record) {
    const warranty = db.findById('warranties', record.warranty_id);
    const allowed = req.user.role === 'ADMIN' || req.user.role === 'ANALISTA_QUALIDADE' || req.user.role === 'RECEBIMENTO_DOCAS'
      || (req.user.role === 'FORNECEDOR' && warranty?.supplier_id === req.user.supplier_id)
      || (req.user.role === 'FORNECEDOR' && !warranty && record.owner_supplier_id === req.user.supplier_id)
      || (req.user.role === 'TRANSPORTADORA' && ['NF', 'COMPROVANTE_COLETA', 'COMPROVANTE_ENTREGA'].includes(record.purpose) && (warranty?.carrier_id === req.user.carrier_id || warranty?.delivery_carrier_id === req.user.carrier_id || (!warranty && record.owner_carrier_id === req.user.carrier_id)));
    if (!allowed) return res.status(404).send('Arquivo nao encontrado');
    if (req.user.role === 'FORNECEDOR' && warranty?.is_laudo_restricted && ['EVIDENCIA', 'LAUDO', 'FOTO_BANCADA', 'PRANCHA_TECNICA'].includes(record.purpose)) {
      return res.status(404).send('Arquivo nao encontrado');
    }
  }
  return res.sendFile(path.join(uploadsPath, filename));
});

// Rotas diretas para páginas corporativas independentes (raiz e sub-caminho /garantiabw)
const sendView = (viewFile) => (req, res) => res.sendFile(path.join(__dirname, 'public', viewFile));

app.get(['/login', '/garantiabw/login'], sendView('login.html'));
app.get(['/fornecedor', '/garantiabw/fornecedor'], sendView('fornecedor.html'));
app.get(['/qualidade', '/garantiabw/qualidade'], sendView('qualidade.html'));
app.get(['/transportadora', '/garantiabw/transportadora'], sendView('transportadora.html'));
app.get(['/laudo', '/garantiabw/laudo'], sendView('laudo.html'));
app.get(['/garantiabw', '/garantiabw/'], sendView('index.html'));

// Handler global de erros
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  const payload = { error: 'Erro interno no servidor' };
  if (process.env.NODE_ENV !== 'production') payload.details = err.message;
  res.status(500).json(payload);
});

// Dados de demonstração são usados somente nos testes. Uma instalação operacional
// começa sem garantias e recebe o primeiro administrador pelo ambiente.
if (db.count('users') === 0) {
  if (process.env.NODE_ENV === 'test' || process.argv[1]?.includes('test-')) {
    runSeed(false);
  } else {
    const email = String(process.env.INITIAL_ADMIN_EMAIL || '').trim().toLowerCase();
    const password = String(process.env.INITIAL_ADMIN_PASSWORD || '');
    if (!email || password.length < 16) {
      throw new Error('Defina INITIAL_ADMIN_EMAIL e INITIAL_ADMIN_PASSWORD com pelo menos 16 caracteres para iniciar a base vazia.');
    }
    db.insert('users', {
      id: `usr_${crypto.randomUUID()}`,
      name: 'Administrador BorgWarner',
      email,
      password_hash: hashPassword(password),
      role: 'ADMIN',
      title: 'Administrador do Sistema',
      active: true,
      supplier_id: null,
      carrier_id: null,
      created_at: new Date().toISOString()
    });
  }
}
await db.flushAndSync();

// Inicia servidor em ambiente não-serverless (VPS, PM2, Docker ou execução direta)
const isTestRun = Boolean(process.argv[1]?.includes('test-') || process.env.NODE_ENV === 'test');
const isDirectServerStart = path.resolve(process.argv[1] || '') === __filename;
if (!process.env.VERCEL && !isTestRun && isDirectServerStart) {
  const httpServer = app.listen(CONFIG.PORT, '0.0.0.0', () => {
    console.log(`[INFO] BorgWarner Garantias API rodando na porta ${CONFIG.PORT} (0.0.0.0)`);
    console.log(`   - Base de Fornecedores: ${db.count('suppliers')} cadastrados`);
    console.log(`   - Regras fiscais: Diretrizes BorgWarner (CFOP 5949 SP / 6949 Outros Estados)`);
    console.log(`   - SLA Fábrica Itatiba: ${CONFIG.RULES.SLA_DAYS_FROM_RECEIPT} dias`);
  });
  const shutdown = () => httpServer.close(async () => {
    try { await db.flushAndSync(); }
    catch (err) { console.error('[DB] Flush final falhou durante o encerramento.', err.code || err.name || 'DatabaseError'); }
    await db.closePostgres();
  });
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

export { app };
