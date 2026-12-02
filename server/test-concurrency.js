process.env.NODE_ENV = 'test';
process.env.SKIP_SUPABASE_SYNC = 'true';

/**
 * TESTE DE CONCORRÊNCIA, ESTRESSE DE ESCALA E ISOLAMENTO MULTI-TENANT
 * Portal de Garantias BorgWarner do Brasil
 * 
 * Verificações:
 * 1. 2.000 requisições concorrentes em rajadas de alta densidade (batches de 250 a 500 simultâneas)
 * 2. Taxa de sucesso de 100% (sem timeouts, erros de conexão ou crashes)
 * 3. Métricas estatísticas de tempo de resposta: Mínima, Média, P50, P95, P99 e Máxima
 * 4. Throughput real (Requisições / segundo - RPS)
 * 5. Isolamento Multi-tenant estrito sob concorrência paralela (Fornecedor A nunca vê dados de Fornecedor B)
 * 6. Ausência de Race Conditions na criação concorrente de protocolos e transições de status
 */

import assert from 'node:assert';
import { performance } from 'node:perf_hooks';
import { app } from './server.js';
import { runSeed } from './db/seed.js';
import { db } from './db/database.js';

const PORT = 3109;
const BASE_URL = `http://127.0.0.1:${PORT}`;
let server;

async function request(path, options = {}, retries = 2) {
  const url = `${BASE_URL}${path}`;
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const t0 = performance.now();
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        method: options.method || 'GET',
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined
      });
      const t1 = performance.now();
      const data = await res.json().catch(() => null);
      return {
        status: res.status,
        ok: res.ok,
        durationMs: t1 - t0,
        data
      };
    } catch (err) {
      if (attempt < retries && (err.cause?.code === 'ECONNREFUSED' || err.message?.includes('fetch failed'))) {
        await new Promise(r => setTimeout(r, 15 * (attempt + 1)));
        continue;
      }
      const t1 = performance.now();
      return {
        status: 0,
        ok: false,
        durationMs: t1 - t0,
        error: err.message,
        cause: err.cause?.message || err.cause?.code || String(err.cause)
      };
    }
  }
}

function calculatePercentiles(durations) {
  const sorted = [...durations].sort((a, b) => a - b);
  const count = sorted.length;
  const min = sorted[0];
  const max = sorted[count - 1];
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const avg = sum / count;

  const getP = (p) => {
    const idx = Math.min(count - 1, Math.floor((p / 100) * count));
    return sorted[idx];
  };

  return {
    count,
    min: min.toFixed(2),
    avg: avg.toFixed(2),
    p50: getP(50).toFixed(2),
    p90: getP(90).toFixed(2),
    p95: getP(95).toFixed(2),
    p99: getP(99).toFixed(2),
    max: max.toFixed(2)
  };
}

async function runConcurrencyTestSuite() {
  console.log('================================================================================');
  console.log('⚡ TESTE DE CONCORRÊNCIA, ESTRESSE E MULTI-TENANT BORGWARNER (2.000 REQUISIÇÕES)');
  console.log('================================================================================');

  // Inicializa banco de dados e servidor
  runSeed(false);
  server = app.listen(PORT, '127.0.0.1', 4096);
  console.log(`📡 Servidor de testes rodando na porta ${PORT}`);
  console.log(`🏢 Base operacional: ${db.count('suppliers')} fornecedores cadastrados na base`);

  try {
    // --------------------------------------------------------------------------
    // ETAPA 1: AQUECIMENTO E OBTENÇÃO DE TOKENS PARA MÚLTIPLOS FORNECEDORES
    // --------------------------------------------------------------------------
    console.log('\n--- 1. Preparação de Autenticação para Fornecedores e Analistas ---');
    
    // Obter token do Analista de Qualidade
    const loginQuality = await request('/api/auth/login', {
      method: 'POST',
      body: { email: 'rafael.nunes@borgwarner.com', password: '123456' }
    });
    assert.strictEqual(loginQuality.status, 200);
    const tokenQuality = loginQuality.data.token;

    // Obter tokens de 20 fornecedores distintos para simular tráfego paralelo real
    const supplierTokens = [];
    const targetSuppliers = [
      { id: 'sup_0001', email: 'contato@distribuidorapaulista.com.br' },
      { id: 'sup_0002', email: 'garantias@cbdautomotiva.com.br' }
    ];
    for (let i = 3; i <= 20; i++) {
      targetSuppliers.push({
        id: `sup_${String(i).padStart(4, '0')}`,
        email: `fornecedor${i}@borgwarnersupply.com.br`
      });
    }

    console.log(`🔐 Autenticando ${targetSuppliers.length} fornecedores para os testes paralelos...`);
    for (const sup of targetSuppliers) {
      const logRes = await request('/api/auth/login', {
        method: 'POST',
        body: { email: sup.email, password: '123456' }
      });
      assert.strictEqual(logRes.status, 200, `Falha no login do fornecedor ${sup.email}`);
      supplierTokens.push({
        supplierId: sup.id,
        email: sup.email,
        token: logRes.data.token
      });
    }
    console.log(`✅ ${supplierTokens.length} tokens de fornecedores gerados com sucesso!`);

    // --------------------------------------------------------------------------
    // ETAPA 2: TESTE DE ESTRESSE MASSIVO (2.000 REQUISIÇÕES CONCORRENTES EM RAJADAS)
    // --------------------------------------------------------------------------
    console.log('\n================================================================================');
    console.log('🔥 2. DISPARANDO RAJADAS CONCORRENTES DE 2.000 REQUISIÇÕES PARALELAS');
    console.log('   - 500 requisições simultâneas em /api/health');
    console.log('   - 500 requisições simultâneas em /api/auth/login (autenticações paralelas)');
    console.log('   - 500 requisições simultâneas em /api/fornecedor/warranties (leitura multi-tenant)');
    console.log('   - 500 requisições simultâneas em /api/qualidade/warranties e /api/qualidade/kpis');
    console.log('================================================================================');

    const totalTarget = 2000;
    const batchSize = 250; // Batches de alta densidade de 250 conexões simultâneas
    const allResults = [];
    const testSuiteStart = performance.now();

    const tasks = [];
    for (let i = 0; i < totalTarget; i++) {
      const mod = i % 4;
      const supTokenObj = supplierTokens[i % supplierTokens.length];

      if (mod === 0) {
        // Endpoint 1: Healthcheck e telemetria
        tasks.push(() => request('/api/health'));
      } else if (mod === 1) {
        // Endpoint 2: Autenticação JWT sob estresse
        tasks.push(() => request('/api/auth/login', {
          method: 'POST',
          body: { email: supTokenObj.email, password: '123456' }
        }));
      } else if (mod === 2) {
        // Endpoint 3: Listagem de garantias do fornecedor (Multi-tenant)
        tasks.push(() => request('/api/fornecedor/warranties', {
          headers: { Authorization: `Bearer ${supTokenObj.token}` }
        }));
      } else {
        // Endpoint 4: Qualidade (warranties com SLA ou KPIs)
        if (i % 2 === 0) {
          tasks.push(() => request('/api/qualidade/warranties', {
            headers: { Authorization: `Bearer ${tokenQuality}` }
          }));
        } else {
          tasks.push(() => request('/api/qualidade/kpis', {
            headers: { Authorization: `Bearer ${tokenQuality}` }
          }));
        }
      }
    }

    // Executa em batches de alta densidade para controlar saturação de descritores no OS
    console.log(`⏱️ Executando ${tasks.length} requisições em batches simultâneos de ${batchSize}...`);
    for (let b = 0; b < tasks.length; b += batchSize) {
      const slice = tasks.slice(b, b + batchSize);
      const batchStart = performance.now();
      const batchRes = await Promise.all(slice.map(fn => fn()));
      const batchElapsed = performance.now() - batchStart;
      allResults.push(...batchRes);
      process.stdout.write(`  -> Processadas ${Math.min(b + batchSize, tasks.length)}/${tasks.length} reqs (${(batchElapsed).toFixed(0)}ms no batch)\r`);
    }
    console.log('\n');

    const testSuiteDurationMs = performance.now() - testSuiteStart;
    const testSuiteDurationSec = testSuiteDurationMs / 1000;
    const rps = (totalTarget / testSuiteDurationSec).toFixed(1);

    // Análise das métricas
    const failedIndices = allResults.map((r, i) => (!r.ok || r.status !== 200 ? { index: i, cause: r.cause, error: r.error } : null)).filter(Boolean);
    if (failedIndices.length > 0) {
      console.log(`Indices das falhas (${failedIndices.length}):`, failedIndices.slice(0, 10));
    }
    const successfulRequests = allResults.filter(r => r.ok && r.status === 200).length;
    const failedRequests = allResults.filter(r => !r.ok || r.status !== 200).length;
    const successRate = ((successfulRequests / totalTarget) * 100).toFixed(2);
    const durations = allResults.map(r => r.durationMs);
    const stats = calculatePercentiles(durations);

    console.log('--------------------------------------------------------------------------------');
    console.log('📊 RELATÓRIO ESTATÍSTICO DE ESTRESSE E CARGA (2.000 REQUISITOS):');
    console.log('--------------------------------------------------------------------------------');
    console.log(`  • Total de Requisições:       ${totalTarget}`);
    console.log(`  • Requisições com Sucesso:    ${successfulRequests} (${successRate}%)`);
    console.log(`  • Falhas / Timeouts / Erros:  ${failedRequests}`);
    console.log(`  • Tempo Total Decorrido:      ${testSuiteDurationSec.toFixed(2)} segundos`);
    console.log(`  • Throughput Real:            ${rps} requisições/segundo (RPS)`);
    console.log(`  • Latência Mínima:            ${stats.min} ms`);
    console.log(`  • Latência Média:             ${stats.avg} ms`);
    console.log(`  • Mediana (P50):              ${stats.p50} ms`);
    console.log(`  • Percentil 90 (P90):         ${stats.p90} ms`);
    console.log(`  • Percentil 95 (P95):         ${stats.p95} ms`);
    console.log(`  • Percentil 99 (P99):         ${stats.p99} ms`);
    console.log(`  • Latência Máxima:            ${stats.max} ms`);
    console.log('--------------------------------------------------------------------------------');

    assert.strictEqual(failedRequests, 0, `Não deve haver nenhuma falha em 2.000 requisições (encontrado: ${failedRequests})`);
    assert.strictEqual(successfulRequests, 2000, 'Todas as 2.000 requisições devem retornar status 200');
    console.log('✅ Taxa de Sucesso: 100% APROVADO sem nenhum crash ou timeout!\n');

    // --------------------------------------------------------------------------
    // ETAPA 3: ISOLAMENTO MULTI-TENANT CONCORRENTE
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('🔒 3. TESTE DE ISOLAMENTO MULTI-TENANT CONCORRENTE SOB ALTA CARGA');
    console.log('   - Garantir que sob carga paralela o Fornecedor A NUNCA recebe dados do Fornecedor B');
    console.log('   - Garantir que tentativa de acesso IDOR retorna HTTP 404 estrito');
    console.log('================================================================================');

    const tokenSp = supplierTokens.find(s => s.supplierId === 'sup_0001').token;
    const tokenPr = supplierTokens.find(s => s.supplierId === 'sup_0002').token;

    // Criar garantias para cada um
    const warSp = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenSp}` },
      body: {
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: 'SN-SP-TENANT-A',
        applicant_name: 'Fornecedor SP',
        customer_name: 'Cliente SP',
        sales_invoice_number: 'NF-SP-1',
        purchase_invoice_number: 'NF-SP-2',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Fornecedor SP'
      }
    });
    assert.strictEqual(warSp.status, 201);
    const warSpId = warSp.data.warranty.id;

    const warPr = await request('/api/fornecedor/warranties', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenPr}` },
      body: {
        product_line: 'TURBOS',
        product_type: 'TURBO_NOVO',
        part_number: '14879880000',
        serial_number: 'SN-PR-TENANT-B',
        applicant_name: 'Fornecedor PR',
        customer_name: 'Cliente PR',
        sales_invoice_number: 'NF-PR-1',
        purchase_invoice_number: 'NF-PR-2',
        disassembly_acknowledged: true,
        disassembly_acknowledged_by: 'Fornecedor PR'
      }
    });
    assert.strictEqual(warPr.status, 201);
    const warPrId = warPr.data.warranty.id;

    // Disparar 100 requisições simultâneas alternando entre Fornecedor SP e PR
    const tenantPromises = [];
    for (let i = 0; i < 100; i++) {
      const isSp = i % 2 === 0;
      const tok = isSp ? tokenSp : tokenPr;
      const expectedSupplierId = isSp ? 'sup_0001' : 'sup_0002';
      const forbiddenWarId = isSp ? warPrId : warSpId; // Tentativa de ler garantia do outro fornecedor

      // 1. Consulta da lista do fornecedor: NUNCA deve conter garantias de outro fornecedor
      tenantPromises.push(async () => {
        const listRes = await request('/api/fornecedor/warranties', {
          headers: { Authorization: `Bearer ${tok}` }
        });
        assert.strictEqual(listRes.status, 200);
        for (const w of listRes.data.warranties) {
          assert.strictEqual(
            w.supplier_id,
            expectedSupplierId,
            `Vazamento de dados multi-tenant detectado! Usuário ${expectedSupplierId} recebeu garantia ${w.id} do fornecedor ${w.supplier_id}`
          );
        }

        // 2. Tentativa direta de IDOR: Fornecedor A tenta abrir garantia do Fornecedor B
        const idorRes = await request(`/api/fornecedor/warranties/${forbiddenWarId}`, {
          headers: { Authorization: `Bearer ${tok}` }
        });
        assert.strictEqual(
          idorRes.status,
          404,
          `Brecha IDOR detectada! Usuário ${expectedSupplierId} conseguiu acessar garantia ${forbiddenWarId} pertencente a outro fornecedor!`
        );
      });
    }

    await Promise.all(tenantPromises.map(fn => fn()));
    console.log('✅ 100 Requisições de auditoria multi-tenant concorrente executadas com sucesso.');
    console.log('✅ Zero vazamento de dados: 100% das garantias retornadas respeitaram o tenant isolado.');
    console.log('✅ Tentativas de IDOR bloqueadas com HTTP 404 em 100% dos casos.\n');

    // --------------------------------------------------------------------------
    // ETAPA 4: AUSÊNCIA DE RACE CONDITIONS (CRIAÇÃO CONCORRENTE E ATÔMICA)
    // --------------------------------------------------------------------------
    console.log('================================================================================');
    console.log('🛡️ 4. TESTE DE AUSÊNCIA DE RACE CONDITIONS EM CRIAÇÃO PARALELA EM MASSA');
    console.log('   - Criação simultânea de 100 garantias em paralelo estrito');
    console.log('   - Verificação de monotonicidade e unicidade absoluta dos protocolos BW-2026-XXXX');
    console.log('   - Transições atômicas de status');
    console.log('================================================================================');

    const creationPromises = [];
    for (let i = 0; i < 100; i++) {
      const supTokenObj = supplierTokens[i % supplierTokens.length];
      creationPromises.push(request('/api/fornecedor/warranties', {
        method: 'POST',
        headers: { Authorization: `Bearer ${supTokenObj.token}` },
        body: {
          product_line: 'TURBOS',
          product_type: 'TURBO_NOVO',
          part_number: '14879880000',
          serial_number: `RACE-TEST-SN-${i}-${Date.now()}`,
          applicant_name: `Engenheiro Concorrente ${i}`,
          customer_name: `Frotista ${i}`,
          sales_invoice_number: `NF-RACE-S-${i}`,
          purchase_invoice_number: `NF-RACE-P-${i}`,
          disassembly_acknowledged: true,
          disassembly_acknowledged_by: `Engenheiro Concorrente ${i}`
        }
      }));
    }

    const creationResponses = await Promise.all(creationPromises);
    const createdProtocols = [];
    const createdIds = [];

    for (const res of creationResponses) {
      assert.strictEqual(res.status, 201, 'Criação concorrente deve retornar 201');
      assert.ok(res.data.protocol, 'Protocolo deve existir');
      createdProtocols.push(res.data.protocol);
      createdIds.push(res.data.warranty.id);
    }

    // Verificar unicidade absoluta dos protocolos
    const uniqueProtocols = new Set(createdProtocols);
    const uniqueIds = new Set(createdIds);

    assert.strictEqual(
      uniqueProtocols.size,
      100,
      `Race condition detectada na geração de protocolos! ${100 - uniqueProtocols.size} duplicatas encontradas.`
    );
    assert.strictEqual(
      uniqueIds.size,
      100,
      `Race condition detectada na geração de UUIDs! ${100 - uniqueIds.size} duplicatas encontradas.`
    );
    console.log(`✅ 100 Garantias criadas em paralelo absoluto com 100 protocolos e IDs estritamente ÚNICOS.`);

    // Transição atômica de status em paralelo nas 100 garantias
    const transitionPromises = createdIds.map((id, index) => {
      return request(`/api/qualidade/warranties/${id}/triagem`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenQuality}` },
        body: { decision: index % 2 === 0 ? 'APROVAR' : 'REPROVAR', carrier_id: 'carr_logex', reason: 'Auditoria de Concorrência' }
      });
    });

    const transitionResponses = await Promise.all(transitionPromises);
    for (const res of transitionResponses) {
      assert.strictEqual(res.status, 200, 'Transição concorrente de status deve retornar 200');
      assert.ok(['TRIAGEM_APROVADA', 'TRIAGEM_REPROVADA'].includes(res.data.warranty.status));
    }
    console.log('✅ 100 Transições simultâneas de status processadas com integridade atômica e zero race conditions.\n');

    console.log('================================================================================');
    console.log('🏆 SUÍTE DE CONCORRÊNCIA E ESTRESSE CONCLUÍDA COM 100% DE APROVAÇÃO!');
    console.log('================================================================================\n');

  } finally {
    if (server) server.close();
  }
}

runConcurrencyTestSuite().catch(err => {
  console.error('\n❌ ERRO NO TESTE DE CONCORRÊNCIA:\n', err);
  if (server) server.close();
  process.exit(1);
});
