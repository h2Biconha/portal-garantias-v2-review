# Portal de Garantias BorgWarner do Brasil — Diretrizes e Regras de Desenvolvimento

Este documento define as **diretrizes e regras oficiais invioláveis** para qualquer engenheiro ou desenvolvedor atuando no **Portal de Garantias BorgWarner do Brasil** (tanto no protótipo de referência em Express/JSON + SPA quanto na refatoração para a arquitetura final de produção).

**Leitura complementar obrigatória para a versão final:** [docs/HANDOFF_ARQUITETURA_E_NEGOCIO.md](docs/HANDOFF_ARQUITETURA_E_NEGOCIO.md) e [server/db/schema.sql](server/db/schema.sql).

---

## 1. Regras de Negócio Invioláveis da BorgWarner do Brasil

1. **Conformidade Estrita com o Boletim Técnico Fiscal BCA0924 e Fluxo Fiscal em 2 Etapas**:
   - Toda solicitação de garantia deve respeitar rigorosamente os requisitos fiscais de remessa em garantia da planta BorgWarner de Itatiba/SP (CNPJ: `61.881.058/0001-86`, Inscrição Estadual: `382.025.224.116`).
   - **Etapa 1 (Prévia da Nota Fiscal / Espelho para SAP)**: Antes de emitir a NF-e no SEFAZ, o distribuidor envia a prévia (PDF ou print) com `Valor Total da Nota`, `Valor Total dos Impostos`, `IPI` e `ICMS` (sem ICMS-ST pós-reforma tributária), sem exigir número de NF ou chave de 44 dígitos. A Qualidade valida no SAP (`PREVIA_NF_APROVADA`) ou solicita correção (`PREVIA_NF_REPROVADA`).
   - **Etapa 2 (Nota Fiscal Oficial no SEFAZ + Códigos SAP de Entrada)**: Somente após a aprovação da prévia o distribuidor emite a NF Oficial (`NF_PENDENTE`). A Qualidade pode aprovar (`NF_APROVADA`) ou rejeitar e solicitar nova NF corrigida (`NF_REPROVADA`). Na aprovação oficial e conferência de portaria são registrados os 3 códigos de rastreabilidade SAP: `Pedido de Entrada` (`sap_inbound_order_number`), `Delivery` (`sap_inbound_delivery_number`) e `Documento de Faturamento` (`sap_inbound_billing_doc`).
   - **Regra de CFOP Estrita (NF Oficial)**:
     - Remessas oriundas do **Estado de São Paulo (SP)**: CFOP obrigatório **`5949`**.
     - Remessas oriundas de **Outros Estados (Interestadual)**: CFOP obrigatório **`6949`**.
     - Qualquer emissão com CFOP divergente da UF do distribuidor deve ser sumariamente rejeitada pelo validador fiscal (`fiscalValidator.js`).
   - **Regra de Volume Unitário (1 Peça por NF)**:
     - Cada Nota Fiscal de remessa deve conter estritamente **1 único item / peça** (`itemsCount === 1`). Notas fiscais consolidadas com múltiplos itens são terminantemente proibidas.

2. **Contagem Regressiva de SLA de 30 Dias (Disparada em Itatiba)**:
   - O prazo regulamentar de **30 dias corridos** começa a contar **exclusivamente a partir da data e hora da confirmação do recebimento físico nas docas da fábrica de Itatiba/SP** (`physical_receipt_date`), nunca da abertura da solicitação ou da coleta.
   - Classificação dinâmica do SLA em tempo real:
     - **OK**: 12 a 30 dias restantes;
     - **ALERTA**: 5 a 11 dias restantes;
     - **CRITICO**: 1 a 4 dias restantes;
     - **ESTOURADO**: 0 ou menos dias restantes.
   - A conclusão do SLA é congelada no momento da emissão oficial do Laudo Técnico (`laudo_date`).

3. **17 Campos Obrigatórios da Planilha XLS de Campo, Regra Thermal e Ciência de Desmontagem**:
   - Toda solicitação de garantia deve preservar os 17 parâmetros veiculares e operacionais da planilha oficial de campo (linha do produto, tipo, Part Number, Serial Number, solicitante, distribuidor, CNPJ, oficina mecânica, NFs e datas de compra e venda, datas e quilometragem de instalação/remoção, dados veiculares completos e código do defeito reclamado conforme catálogo oficial).
   - **Regra da Linha Thermal**: Quando `product_line === 'THERMAL'` (embreagens viscosas e ventiladores), o campo `serial_number` não é exigido do cliente e assume automaticamente **`N/A`** (bloqueado na interface), mantendo obrigatoriedade estrita para `TURBOS`.
   - **Termo de Ciência de Desmontagem**: A abertura da garantia exige aceite formal (`disassembly_acknowledged`, `disassembly_acknowledged_by`, `disassembly_acknowledged_at`) declarando ciência de que a peça será desmontada para perícia e devolvida desmontada em caso de improcedência.
   - **Prevenção de Duplicidade**: Garantir idempotência contra duplo clique e sequência monotônica única de protocolos (`BW-YYYY-XXXX`).

4. **Laudo Técnico Oficial BorgWarner Form PIG 10.02.05-02-01 e Sigilo de Procedência**:
   - A conclusão técnica é formalizada pelo formulário oficial **Form PIG 10.02.05-02-01**.
   - **Dois campos técnicos distintos na bancada**: `technical_opinion` (parecer pericial da falha) e `customer_recommendations` (recomendações e orientações técnicas ao cliente/mecânico).
   - **Prancha Fotográfica Flexível com Crop/Zoom**: 6 evidências padrão (`6.1` Vista Geral, `6.2` Plaqueta P/N e S/N, `6.3` Mancal/Eixo, `6.4` Causa Raiz, `6.5` Vedação/Silicone, `6.6` Admissão/Compressor) com suporte a fotos extras (até 20 slots) e ferramenta de recorte/zoom (`crop`) antes do envio.
   - **Regra Crítica de Sigilo (`PROCEDENTE` vs `IMPROCEDENTE`)**:
     - `PROCEDENTE`: O laudo pericial completo com fotos de desmontagem é **restrito internamente à BorgWarner (`is_laudo_restricted: true`)** para auditoria/jurídico. O cliente/distribuidor visualiza e recebe apenas o **Comunicado Oficial de Garantia Procedente** autorizando a **substituição por peça nova** (ou crédito financeiro de exceção no valor unitário real `warranty_invoice_unit_price` se indisponível em estoque).
     - `IMPROCEDENTE`: O cliente recebe o Laudo Form PIG completo fundamentado e a peça desmontada é devolvida fisicamente.
   - **Rastreabilidade SAP de Retorno/Saída (ambos os resultados)**: Tanto na reposição de peça nova (`PROCEDENTE`, controlada pelo `Part Number` sem exigir login do Almoxarifado) quanto na devolução física desmontada (`IMPROCEDENTE`), registrar `Pedido SAP de Retorno`, `Delivery de Retorno`, `NF de Retorno/Saída`, `Data de Emissão da NF` e `Transportadora`.
   - **Exportação Power BI**: Disponibilizar exportação bruta CSV/Excel UTF-8 com datas ISO `YYYY-MM-DD` e todos os códigos SAP de entrada e saída.

---

## 2. Regras de Segurança Invioláveis (OWASP & Multi-Tenancy)

1. **Isolamento Rigoroso de Inquilino / Dono (Tenant Isolation & IDOR)**:
   - `FORNECEDOR` acessa estritamente garantias onde `w.supplier_id === req.user.supplier_id` (e nunca visualiza `internal_notes` nem o laudo pericial interno de garantias `PROCEDENTE`).
   - `TRANSPORTADORA` acessa estritamente remessas onde `w.carrier_id === req.user.carrier_id`.
   - Tentativas cruzadas não autorizadas devem retornar `HTTP 404` ou `HTTP 403 Forbidden`.

2. **Alinhamento Estrito de Perfis e RBAC**:
   - Perfis oficiais: `FORNECEDOR`, `ANALISTA_QUALIDADE`, `RECEBIMENTO_DOCAS`, `TRANSPORTADORA`, `ADMIN`.
   - Cada distribuidor opera com 1 login corporativo padrão por CNPJ filial, com configuração de modelo de logística reversa (`DISTRIBUIDOR_ENVIA` ou `TRANSPORTADORA_RETIRA`) no módulo de Gestão de Usuários.

3. **Higiene Criptográfica e Gestão de Segredos**:
   - É estritamente proibido inserir chaves, tokens, URLs privadas ou fallbacks hardcoded de segredos (`JWT_SECRET`, `SUPABASE_KEY`, chaves SSH, IPs de VPS) no código versionado.
   - Variáveis de ambiente devem ser carregadas exclusivamente via `.env` / ambiente do host (vide `.env.example`), com falha explícita em `NODE_ENV=production` se `JWT_SECRET` estiver ausente.

---

## 3. Proibição Total de Dados Estáticos ou Genéricos Hardcoded

1. **Origem Dinâmica Obrigatória de Seleções e Catálogos**:
   - É proibido criar listas estáticas fictícias ou arrays fixos de opções no código.
   - Transportadoras, códigos de defeito reclamado, códigos de diagnóstico de engenharia e aplicações veiculares devem ser consultados dinamicamente do banco de dados / API.
   - Valores financeiros de crédito devem usar exclusivamente `warranty_invoice_unit_price` da NF real, sem fallback fictício.

2. **Consulta Prévia Obrigatória ao Usuário**:
   - Em caso de dúvida sobre regras fiscais não mapeadas ou decisões de produto, pergunte antes de inventar.

---

## 4. Proibição Estrita de Arquivos Fictícios / Dummies / Mocks

- É proibido injetar caminhos fictícios como `/uploads/nfs/mock_nf.pdf` ou `/uploads/comprovantes/canhoto_coleta.pdf` como valores padrão no formulário ou no banco. Documentos ausentes devem permanecer `null` ou string vazia até o upload real.

---

## 5. Proibição Estrita de Emojis no Sistema (Padrão Corporativo Limpo)

- É proibido usar emojis em botões, menus, tabelas, cards, modais, notificações (`showToast`), laudos técnicos ou PDFs.
- Utilize exclusivamente ícones vetoriais SVG limpos (`getIcon(...)`, `<svg class="svg-ic">`), badges semânticas e redação técnica formal.

---

## 6. Padrão Obrigatório de Responsividade e Modais (Viewport & Flexbox)

- Nenhum modal pode exceder `90vh` de altura.
- Utilize backdrop fixo centralizado e card `.modal-box` com `max-height: 90vh; display: flex; flex-direction: column; overflow: hidden;`, cabeçalho e rodapé com `flex-shrink: 0;` e `.modal-body` com `overflow-y: auto; flex: 1;`.

---

## 7. Validação Sintática e Testes Obrigatórios Pré-Deploy (Protótipo)

No protótipo atual, antes de encerrar qualquer tarefa ou fazer push na `main`, execute e garanta 100% de aprovação:

```powershell
node server/scripts/validate_syntax.js
npm.cmd --prefix server run test:all
```

Na refatoração para a versão final de produção, substitua ou estenda esses comandos pela suíte de build, lint, testes unitários/integração e E2E da nova arquitetura, mantendo a cobertura de todas as regras de negócio acima.
