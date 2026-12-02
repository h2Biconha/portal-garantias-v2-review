import crypto from 'node:crypto';
import { CONFIG, DEFAULT_RAFAEL_SIGNATURE } from '../config.js';
import { db } from './database.js';
import { hashPassword } from '../utils/password.js';
import { getDemoWarrantyProcess, getDemoWarrantyProcess2, getDemoWarrantyProcess3, getDemoAuditLogs } from '../scripts/seed_demo_process.js';
import { OFFICIAL_DEFECT_CODES } from './defectCatalog.js';

export { DEFAULT_RAFAEL_SIGNATURE };

export function runSeed(verbose = true) {
  if (verbose) console.log('[SEED] Iniciando carga e seed de dados da BorgWarner do Brasil...');
  db.clearAll();
  const defaultHashedPassword = hashPassword('123456');

  // ADMIN DO SISTEMA
  const adminUser = {
    id: 'usr_admin_0001',
    name: 'Administrador BorgWarner',
    email: 'admin@borgwarner.com',
    password_hash: defaultHashedPassword,
    role: 'ADMIN',
    title: 'Administrador do Sistema',
    signature: 'Administrador BorgWarner - Gestao Global',
    reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
    active: true,
    supplier_id: null,
    carrier_id: null,
    created_at: new Date().toISOString()
  };

  // 1. ANALISTAS DE QUALIDADE DA FABRICA
  const qualityAnalysts = [
    {
      id: 'usr_analista_rafael',
      name: 'Rafael Nunes',
      email: 'rafael.nunes@borgwarner.com',
      password_hash: defaultHashedPassword,
      role: 'ANALISTA_QUALIDADE',
      title: 'Analista de Qualidade',
      signature: DEFAULT_RAFAEL_SIGNATURE,
      reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
      active: true,
      supplier_id: null,
      carrier_id: null,
      created_at: new Date().toISOString()
    },
    {
      id: 'usr_analista_carlos',
      name: 'Carlos Mendes',
      email: 'carlos.mendes@borgwarner.com',
      password_hash: defaultHashedPassword,
      role: 'ANALISTA_QUALIDADE',
      title: 'Analista de Qualidade Pleno',
      signature: 'Carlos Mendes - Engenharia de Qualidade BorgWarner',
      reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
      active: true,
      supplier_id: null,
      carrier_id: null,
      created_at: new Date().toISOString()
    },
    {
      id: 'usr_analista_marina',
      name: 'Marina Silveira',
      email: 'marina.silveira@borgwarner.com',
      password_hash: defaultHashedPassword,
      role: 'ANALISTA_QUALIDADE',
      title: 'Analista de Qualidade Senior',
      signature: 'Marina Silveira - Pericia Tecnica de Garantias',
      reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
      active: true,
      supplier_id: null,
      carrier_id: null,
      created_at: new Date().toISOString()
    }
  ];

  // 2. TRANSPORTADORAS HOMOLOGADAS
  const carriers = [
    {
      id: 'carr_logex',
      cnpj: '12.345.678/0001-90',
      company_name: 'LogEx Logistica e Transportes Rodoviarios Ltda.',
      trade_name: 'LogEx Cargas',
      contact_email: 'operacoes@logex.com.br',
      contact_phone: '(11) 4004-9800',
      created_at: new Date().toISOString()
    },
    {
      id: 'carr_rotasul',
      cnpj: '23.456.789/0001-81',
      company_name: 'Rota Sul Cargo Express Ltda.',
      trade_name: 'Rota Sul Cargo',
      contact_email: 'despacho@rotasulcargo.com.br',
      contact_phone: '(41) 3340-7700',
      created_at: new Date().toISOString()
    },
    {
      id: 'carr_viarapida',
      cnpj: '34.567.890/0001-72',
      company_name: 'Via Rapida Logistica de Precisao Ltda.',
      trade_name: 'Via Rapida Log',
      contact_email: 'logistica@viarapidalog.com.br',
      contact_phone: '(19) 3880-1122',
      created_at: new Date().toISOString()
    }
  ];

  const carrierUsers = carriers.map((c, i) => ({
    id: `usr_carrier_${i + 1}`,
    name: `Operador ${c.trade_name}`,
    email: c.contact_email,
    password_hash: defaultHashedPassword,
    role: 'TRANSPORTADORA',
    title: 'Operador Logistico',
    signature: `Operador ${c.trade_name} - Logistica Reversa`,
    reverse_logistics_type: 'TRANSPORTADORA_RETIRA',
    active: true,
    supplier_id: null,
    carrier_id: c.id,
    created_at: new Date().toISOString()
  }));

  // 3. CATALOGO OFICIAL DE CODIGOS DE DEFEITOS EXTRAIDOS DO EXCEL BORGWARNER
  const defectCodes = OFFICIAL_DEFECT_CODES;

  // 4. GERACAO EM MASSA DE 2.000 FORNECEDORES
  const suppliers = [];
  const supplierUsers = [];

  const UFs = ['SP', 'PR', 'MG', 'RJ', 'RS', 'SC', 'GO', 'BA', 'PE', 'ES', 'MT', 'MS', 'CE'];
  const citiesByUf = {
    SP: ['Sao Paulo', 'Campinas', 'Ribeirao Preto', 'Itatiba', 'Jundiai', 'Sorocaba', 'Bauru', 'Sao Jose dos Campos'],
    PR: ['Curitiba', 'Londrina', 'Maringa', 'Cascavel', 'Ponta Grossa', 'Foz do Iguacu'],
    MG: ['Belo Horizonte', 'Uberlandia', 'Contagem', 'Juiz de Fora', 'Betim'],
    RJ: ['Rio de Janeiro', 'Duque de Caxias', 'Niteroi', 'Resende'],
    RS: ['Porto Alegre', 'Caxias do Sul', 'Canoas', 'Passo Fundo'],
    SC: ['Joinville', 'Florianopolis', 'Blumenau', 'Chapeco', 'Itajai'],
    GO: ['Goiania', 'Aparecida de Goiania', 'Anapolis'],
    BA: ['Salvador', 'Feira de Santana', 'Vitoria da Conquista'],
    PE: ['Recife', 'Jaboatao dos Guararapes', 'Caruaru'],
    ES: ['Vitoria', 'Serra', 'Vila Velha'],
    MT: ['Cuiaba', 'Rondonopolis', 'Sinop'],
    MS: ['Campo Grande', 'Dourados'],
    CE: ['Fortaleza', 'Sobral']
  };

  const nameRoots = [
    'Companhia Brasileira de DT Automotiva S/A',
    'Distribuidora Paulista de Autotecas S/A',
    'Rodopecas Distribuidora de Pecas Diesel Ltda.',
    'Dpaschoal Pecas e Turbos S/A',
    'Maringa Distribuidora Diesel Ltda.',
    'Autopecas Sulamericana Ltda.',
    'Nova Era Turbocompressores e Pecas',
    'RodoDiesel Distribuidora Nacional',
    'TurboPower Distribuicao e Pecas Ltda.',
    'Brasil Pecas e Sistemas Termicos S/A',
    'Expresso Pecas Rodoviarias Ltda.',
    'Garantia Pecas e Acessorios Diesel'
  ];

  function formatCNPJ(num) {
    const s = String(num).padStart(14, '0');
    return `${s.slice(0, 2)}.${s.slice(2, 5)}.${s.slice(5, 8)}/${s.slice(8, 12)}-${s.slice(12, 14)}`;
  }

  // Dois fornecedores fixos para os testes e demonstracao do frontend
  // 1. Fornecedor de SP (exige CFOP 5949)
  const supSp = {
    id: 'sup_0001',
    cnpj: '11.222.333/0001-44',
    company_name: 'Distribuidora Paulista de Autopecas S/A',
    trade_name: 'Distribuidora Paulista Diesel',
    state: 'SP',
    city: 'Campinas',
    address: 'Av. das Industrias, 1500 - Distrito Industrial',
    default_carrier_id: 'carr_logex',
    contact_name: 'Joao Pedro Alencar',
    contact_email: 'contato@distribuidorapaulista.com.br',
    contact_phone: '(19) 3780-4500',
    created_at: new Date().toISOString()
  };
  suppliers.push(supSp);
  supplierUsers.push({
    id: 'usr_sup_0001',
    name: supSp.contact_name,
    email: supSp.contact_email,
    password_hash: defaultHashedPassword,
    role: 'FORNECEDOR',
    title: 'Responsavel Garantias',
    signature: `${supSp.contact_name} - ${supSp.trade_name}`,
    reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
    active: true,
    supplier_id: supSp.id,
    carrier_id: null,
    created_at: new Date().toISOString()
  });

  // 2. Fornecedor fora de SP (ex: PR - exige CFOP 6949)
  const supPr = {
    id: 'sup_0002',
    cnpj: '22.333.444/0001-55',
    company_name: 'COMPANHIA BRASILEIRA DE DT AUTOMOTIVA SA',
    trade_name: 'CBD Automotiva Curitiba',
    state: 'PR',
    city: 'CURITIBA',
    address: 'Rua Marechal Deodoro, 3200 - Centro',
    default_carrier_id: 'carr_logex',
    contact_name: 'Marcos Vinicius Stralango',
    contact_email: 'garantias@cbdautomotiva.com.br',
    contact_phone: '(41) 3210-9900',
    created_at: new Date().toISOString()
  };
  suppliers.push(supPr);
  supplierUsers.push({
    id: 'usr_sup_0002',
    name: supPr.contact_name,
    email: supPr.contact_email,
    password_hash: defaultHashedPassword,
    role: 'FORNECEDOR',
    title: 'Gerente Pos-Vendas',
    signature: `${supPr.contact_name} - ${supPr.trade_name}`,
    reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
    active: true,
    supplier_id: supPr.id,
    carrier_id: null,
    created_at: new Date().toISOString()
  });

  // Geracao massiva ate completar 2.000 fornecedores
  const baseCNPJ = 30000000000100n;
  for (let i = 3; i <= 2000; i++) {
    const id = `sup_${String(i).padStart(4, '0')}`;
    const cnpjRaw = baseCNPJ + BigInt(i * 137);
    const cnpj = formatCNPJ(cnpjRaw.toString());
    const uf = UFs[i % UFs.length];
    const cityList = citiesByUf[uf] || ['Capital'];
    const city = cityList[i % cityList.length];
    const rootName = nameRoots[i % nameRoots.length];
    const companyName = `${rootName} Filial ${i}`;
    const tradeName = `${rootName.split(' ')[0]} ${city}`;
    const email = `fornecedor${i}@borgwarnersupply.com.br`;

    const sup = {
      id,
      cnpj,
      company_name: companyName,
      trade_name: tradeName,
      state: uf,
      city,
      address: `Rodovia BR-${101 + (i % 200)}, Km ${10 + (i % 80)}`,
      contact_name: `Responsavel Garantia ${i}`,
      contact_email: email,
      contact_phone: `(11) 9${String(10000000 + i).slice(0, 8)}`,
      created_at: new Date().toISOString()
    };
    suppliers.push(sup);

    // Usuario de login para cada fornecedor
    supplierUsers.push({
      id: `usr_${id}`,
      name: sup.contact_name,
      email: sup.contact_email,
      password_hash: defaultHashedPassword,
      role: 'FORNECEDOR',
      title: 'Responsavel Garantias',
      signature: `${sup.contact_name} - ${sup.trade_name}`,
      reverse_logistics_type: 'DISTRIBUIDOR_ENVIA',
      active: true,
      supplier_id: sup.id,
      carrier_id: null,
      created_at: new Date().toISOString()
    });
  }

  // 5. GARANTIAS EM MULTIPLOS STATUS PARA DEMONSTRACAO E TESTES (BANCO 100% LIMPO)
  const demoWarranty = getDemoWarrantyProcess();
  const demoWarranty2 = getDemoWarrantyProcess2();
  const demoWarranty3 = getDemoWarrantyProcess3();
  const demoLogs = getDemoAuditLogs();
  const initialWarranties = [demoWarranty, demoWarranty2, demoWarranty3];

  // PERSISTENCIA INICIAL NO BANCO
  db.insertMany('users', [adminUser, ...qualityAnalysts, ...carrierUsers, ...supplierUsers]);
  db.insertMany('suppliers', suppliers);
  db.insertMany('carriers', carriers);
  db.insertMany('defect_codes', defectCodes);
  db.insertMany('warranties', initialWarranties);
  db.insertMany('audit_logs', demoLogs);

  if (verbose) {
    console.log(`[SEED] Concluido com sucesso:`);
    console.log(`   - ${suppliers.length} Fornecedores cadastrados (SP e demais estados)`);
    console.log(`   - ${qualityAnalysts.length} Analistas de Qualidade BorgWarner`);
    console.log(`   - ${carriers.length} Transportadoras homologadas`);
    console.log(`   - ${defectCodes.length} Codigos tecnicos de defeito`);
    console.log(`   - ${initialWarranties.length} Garantias iniciais em multiplos status`);
    console.log(`   - Total de usuarios: ${1 + qualityAnalysts.length + carrierUsers.length + supplierUsers.length}`);
  }
}

// Execucao direta se chamado via terminal
if (process.argv[1]?.endsWith('seed.js')) {
  runSeed(true);
}
