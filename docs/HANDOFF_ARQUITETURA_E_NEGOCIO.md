# Especificação de handoff para a versão final de produção

Este documento reúne todo o conhecimento de negócio, os requisitos validados com o usuário real da BorgWarner do Brasil (Engenharia de Qualidade de Itatiba/SP, reunião experimental de 18/11/2026), a máquina de estados, o dicionário de dados e os contratos funcionais implementados no protótipo.

**Premissa arquitetural.** A equipe responsável pela versão final tem total liberdade para escolher stack, linguagem, framework frontend/backend, banco de dados relacional e estratégia de nuvem/hospedagem. O protótipo em Node.js/Express + SPA vanilla neste repositório atua como referência funcional executável. As **regras de negócio e contratos de domínio** abaixo são invioláveis e precisam ser preservados na arquitetura final.

---

## 1. Contexto operacional da BorgWarner (Planta Itatiba/SP)

* **Empresa destinatária:** BorgWarner do Brasil Ltda.
* **CNPJ:** `61.881.058/0001-86` | **Inscrição Estadual:** `382.025.224.116`
* **Endereço de entrega física:** Av. Fioravante Piovani, 2500, Jardim das Laranjeiras, Itatiba/SP, CEP `13257-700`
* **Volume operacional estimado pelo usuário:** aproximadamente 100 solicitações de garantia por mês, atendendo distribuidores autorizados em todo o Brasil (base de referência simulada com 2.000 distribuidores).
* **Implantação planejada:** Início do zero para novos processos (sem migração obrigatória das planilhas Excel legadas). Substitui o controle manual em planilhas compartilhadas onde ocorrem inversões de data (`MM/DD` vs `DD/MM`) e perda de rastreabilidade entre Qualidade e Portaria/Recebimento.
* **Bloqueio de rede corporativa identificado na reunião:** O firewall da rede interna da BorgWarner bloqueia uploads de imagens/arquivos para domínios externos não homologados. Na versão final de produção, a aplicação e o storage de mídia devem estar hospedados sob domínio ou infraestrutura aprovada pela TI da BorgWarner.

---

## 2. Regras de negócio invioláveis

### 2.1 Conformidade fiscal (Boletim Técnico Fiscal BCA0924 e Fluxo em 2 Etapas)
1. **Fluxo fiscal obrigatório em duas etapas (validado na reunião experimental):**
   * **Etapa 1 (Prévia da Nota Fiscal / Espelho para SAP):** Após a aprovação da triagem visual, o distribuidor **não** deve emitir a NF-e diretamente no SEFAZ. Primeiro ele anexa o PDF ou print da **Prévia da Nota Fiscal** informando `Valor Total da Nota`, `Valor Total dos Impostos`, `Valor de IPI` e `Valor de ICMS` (sem ICMS-ST pós-reforma tributária), sem exigir Número da NF nem Chave de Acesso. A Qualidade simula esses valores no SAP e aprova ou solicita correção da prévia.
   * **Etapa 2 (Nota Fiscal Oficial no SEFAZ + Controle SAP de Entrada):** Somente após a Prévia ser aprovada (`PREVIA_NF_APROVADA`), o distribuidor emite a NF-e oficial no SEFAZ e envia o XML/PDF e dados oficiais (`NF_PENDENTE`). A Qualidade confere a NF Oficial no SAP. Caso o distribuidor tenha emitido a NF Oficial divergente da prévia, a Qualidade pode **rejeitar a NF Oficial (`NF_REPROVADA`)** e exigir o reenvio corrigido. Ao aprovar a NF Oficial (`NF_APROVADA`), a Qualidade e a Portaria registram os 3 códigos de rastreabilidade interna do SAP:
     - `sap_inbound_order_number` (**Pedido de Entrada SAP**);
     - `sap_inbound_delivery_number` (**Delivery de Entrada**);
     - `sap_inbound_billing_doc` (**Documento de Faturamento de Entrada**).
2. **Regra estrita de CFOP (na NF Oficial):**
   * Distribuidor sediado em **SP**: CFOP obrigatório **`5949`**.
   * Distribuidor de **outros estados (interestadual)**: CFOP obrigatório **`6949`**.
3. **Regra estrita de volume unitário:** Exatamente **1 peça por Nota Fiscal** (`warranty_invoice_items_count === 1`). Notas fiscais consolidadas com múltiplos itens devem ser rejeitadas.
4. **Destinatário obrigatório:** CNPJ `61.881.058/0001-86` (BorgWarner Itatiba/SP).

### 2.2 Motor de SLA de 30 dias corridos
* A contagem regressiva de **30 dias corridos** começa exclusivamente na data/hora do **recebimento físico nas docas da fábrica de Itatiba/SP** (`physical_receipt_date`), nunca na abertura da garantia nem na coleta.
* Faixas oficiais de alerta:
  * **OK:** 12 a 30 dias restantes;
  * **ALERTA:** 5 a 11 dias restantes;
  * **CRITICO:** 1 a 4 dias restantes;
  * **ESTOURADO:** 0 ou menos dias restantes.
* O relógio é congelado no momento da emissão oficial do laudo (`laudo_date`).

### 2.3 Regras de abertura da solicitação (17 Campos XLS + Thermal + Ciência de Desmontagem)
1. Preservar todos os **17 campos da planilha oficial de campo** (linha do produto, tipo, P/N, S/N, solicitante, cliente/distribuidor, CNPJ, oficina mecânica, NF de venda e data, NF de compra e data, instalação/remoção e quilometragem, marca/modelo/motor/ano/aplicação do veículo e código do defeito reclamado conforme catálogo oficial).
2. **Exceção da Linha Thermal:** Quando `product_line === 'THERMAL'` (embreagens viscosas e ventiladores), o campo `serial_number` não deve ser exigido do cliente; deve ser bloqueado na UI e preenchido automaticamente com **`N/A`**, pois em peças Thermal o número de série fica em QR Code de difícil leitura em campo. Para `TURBOS`, o `serial_number` permanece obrigatório.
3. **Termo de Ciência de Desmontagem:** Na abertura, exigir aceite formal (checkbox + assinatura virtual do responsável com timestamp) declarando ciência de que o componente será integralmente desmontado na bancada técnica e devolvido desmontado em caso de improcedência.
4. **Prevenção de duplicidade:** Garantir idempotência no envio de nova garantia e geração monotônica segura de protocolos (`BW-YYYY-XXXX`), impedindo colisão ou reutilização de numeração em caso de exclusão ou duplo clique.

### 2.4 Bancada técnica, Laudo Form PIG 10.02.05-02-01 e sigilo de laudo procedente
1. **Dois campos de texto separados na bancada:**
   * `technical_opinion`: Diagnóstico pericial oficial do que ocorreu com a peça (carregado dinamicamente pelo catálogo de códigos de diagnóstico e editável pelo analista).
   * `customer_recommendations`: Orientações e recomendações práticas ao cliente/mecânico (o que deveria ter sido feito ou cuidados na instalação da nova peça).
2. **Prancha fotográfica flexível com edição:**
   * 6 slots padrão oficiais (`6.1` Vista Geral, `6.2` Plaqueta P/N e S/N, `6.3` Mancal e Eixo, `6.4` Causa Raiz, `6.5` Vedação/Silicone, `6.6` Admissão/Compressor) com possibilidade de **adicionar fotos extras** (no protótipo até 20 slots) para falhas complexas.
   * Ferramenta de **recorte e zoom (`crop`)** antes do upload da foto na bancada para destacar detalhes da avaria.
   * Suporte a evidências em vídeo com geração de miniatura e player integrado.
3. **Regra crítica de sigilo do laudo `PROCEDENTE`:**
   * Quando o parecer final é **`PROCEDENTE`** (defeito de fabricação), a BorgWarner **não compartilha o laudo pericial detalhado nem as fotos internas de desmontagem com o cliente**.
   * O laudo completo Form PIG 10.02.05-02-01 fica arquivado com chancela **`USO INTERNO RESTRITO BORGWARNER`** (acessível apenas a `ANALISTA_QUALIDADE` e `ADMIN` para histórico técnico e auditoria jurídica).
   * O distribuidor (`FORNECEDOR`) visualiza e recebe apenas o **Comunicado Oficial de Garantia Procedente**, informando que a análise concluiu pela procedência e autorizou a **substituição por produto novo** (além de eventuais `customer_recommendations`).
   * Quando o parecer é **`IMPROCEDENTE`**, o distribuidor recebe o Laudo Form PIG completo com fotos, diagnóstico e aviso de devolução da peça desmontada.
4. **Anotações técnicas internas (`internal_notes`):** Estritamente restritas à equipe BorgWarner (`ANALISTA_QUALIDADE` e `ADMIN`); nunca devem ser retornadas em respostas de API destinadas a `FORNECEDOR` ou `TRANSPORTADORA`.

### 2.5 Fluxo pós-laudo SAP (`PROCEDENTE` e `IMPROCEDENTE`) e logística
1. **Resolução padrão para `PROCEDENTE`:** Troca por peça nova (substituição). O crédito financeiro (`CREDITO_GERADO`, baseado no valor unitário real `warranty_invoice_unit_price` sem valores fictícios) ocorre apenas como exceção por indisponibilidade de peça em estoque.
2. **Controle interno na Etapa 1 (`PROCEDENTE`):** Não requer login do Almoxarifado no portal. O analista controla a solicitação pelo **`Part Number (P/N)`** da peça (substituindo Ordem de Produção) e atualiza as etapas para dar visibilidade ao cliente (`Autorizado -> Separação -> Embalagem -> Enviado -> Entregue`).
3. **Códigos SAP de retorno obrigatórios para ambos (`PROCEDENTE` e `IMPROCEDENTE`):** Tanto a peça nova enviada na garantia procedente quanto a peça desmontada devolvida na improcedente exigem emissão de NF de saída/retorno no SAP, registrando:
   * `sap_order_number` (**Nº Pedido SAP de Retorno/Saída**);
   * `sap_delivery_number` (**Nº Delivery SAP de Retorno/Saída**);
   * `replacement_invoice_number` / `return_invoice_number` (**Nº NF de Retorno/Saída**);
   * `replacement_invoice_date` / `return_invoice_date` (**Data de Emissão da NF**);
   * Transportadora responsável pelo transporte (`Braspress`, `JGA`, `Translovato` ou cadastro dinâmico). No retorno de Itatiba ao cliente, a expedição aproveita coletas consolidadas de pedidos regulares.
4. **Gestão de contas e frete de coleta reversa:** Cada login de distribuidor corresponde a um CNPJ filial (evitando múltiplos logins por pessoa física que se perdem em trocas de funcionário). No cadastro de usuários/distribuidores, configura-se se o envio é feito pelo distribuidor (`DISTRIBUIDOR_ENVIA`) ou retirado por transportadora paga pela BorgWarner (`TRANSPORTADORA_RETIRA`, aplicável aos 3 grandes grupos de clientes com transportadora definida por CNPJ filial/UF).

### 2.6 Regras de segurança, dados e interface
* **Isolamento multi-tenant (anti-IDOR):** `FORNECEDOR` só consulta/edita garantias com `w.supplier_id === user.supplier_id`; `TRANSPORTADORA` só acessa remessas com `w.carrier_id === user.carrier_id`. Tentativas cruzadas devem retornar `404` ou `403`.
* **Zero dados estáticos fictícios / zero arquivos dummy:** Transportadoras e códigos de defeito/diagnóstico devem sempre vir do banco de dados. Documentos não anexados devem permanecer `null`.
* **Padrão visual corporativo BorgWarner:** Proibição estrita de emojis na UI, notificações e laudos; utilizar ícones vetoriais SVG limpos e badges semânticas. Modais responsivos limitados a `90vh` com cabeçalho/rodapé fixos e corpo com rolagem independente.

---

## 3. Máquina de estados oficial do processo

```mermaid
stateDiagram-v2
    [*] --> AGUARDANDO_TRIAGEM : Abertura (17 campos + Ciencia Desmontagem)
    AGUARDANDO_TRIAGEM --> FOTOS_RECUSADAS : Qualidade solicita novas fotos/videos
    FOTOS_RECUSADAS --> AGUARDANDO_TRIAGEM : Distribuidor reenvia evidencias
    AGUARDANDO_TRIAGEM --> TRIAGEM_REPROVADA : Improcedente na triagem preliminar
    AGUARDANDO_TRIAGEM --> AGUARDANDO_NF : Triagem Visual Aprovada

    AGUARDANDO_NF --> PREVIA_NF_PENDENTE : 1a Etapa - Distribuidor envia Previa NF (PDF + IPI/ICMS)
    PREVIA_NF_PENDENTE --> PREVIA_NF_REPROVADA : Qualidade pede ajuste nos impostos da Previa
    PREVIA_NF_REPROVADA --> PREVIA_NF_PENDENTE : Distribuidor reenvia Previa corrigida
    PREVIA_NF_PENDENTE --> PREVIA_NF_APROVADA : Qualidade valida Previa no SAP

    PREVIA_NF_APROVADA --> NF_PENDENTE : 2a Etapa - Distribuidor emite e envia NF Oficial (SEFAZ)
    NF_PENDENTE --> NF_REPROVADA : Qualidade rejeita NF Oficial e pede correcao
    NF_REPROVADA --> NF_PENDENTE : Distribuidor reenvia NF Oficial corrigida
    NF_PENDENTE --> NF_APROVADA : Qualidade aprova NF no SAP + Pedido/Delivery/Doc Faturamento

    NF_APROVADA --> COLETA_AGENDADA : Transportadora agenda coleta (se TRANSPORTADORA_RETIRA)
    COLETA_AGENDADA --> COLETA_COM_OCORRENCIA : Ocorrencia operacional + reagendamento
    COLETA_COM_OCORRENCIA --> COLETA_AGENDADA : Nova data agendada
    COLETA_AGENDADA --> EM_TRANSITO : Coleta confirmada com CT-e
    NF_APROVADA --> EM_TRANSITO : Envio direto pelo distribuidor (se DISTRIBUIDOR_ENVIA)
    EM_TRANSITO --> ENTREGUE_ITATIBA : Entrega nas docas pela transportadora

    ENTREGUE_ITATIBA --> RECEBIDO_FISICAMENTE : Portaria/Docas confirma chegada (DISPARA SLA 30d)
    EM_TRANSITO --> RECEBIDO_FISICAMENTE : Portaria/Docas confirma chegada (DISPARA SLA 30d)
    RECEBIDO_FISICAMENTE --> EM_ANALISE_TECNICA : Bancada tecnica (fotos + crop + diagnostico)

    EM_ANALISE_TECNICA --> LAUDO_EMITIDO_PROCEDENTE : Parecer PROCEDENTE (Laudo restrito BW + Comunicado Cliente)
    LAUDO_EMITIDO_PROCEDENTE --> TROCA_AUTORIZADA : Substituicao por peca nova + Fluxo SAP Retorno
    LAUDO_EMITIDO_PROCEDENTE --> CREDITO_GERADO : Excecao sem estoque (valor real da NF)

    EM_ANALISE_TECNICA --> LAUDO_EMITIDO_IMPROCEDENTE : Parecer IMPROCEDENTE (Laudo completo ao cliente)
    LAUDO_EMITIDO_IMPROCEDENTE --> DEVOLUCAO_EM_TRANSITO : Pedido SAP + Delivery + NF Retorno + Despacho
    DEVOLUCAO_EM_TRANSITO --> DEVOLVIDO_AO_DISTRIBUIDOR : Confirmacao de entrega no distribuidor
```

---

## 4. Modelo de dados relacional de referência

O DDL completo encontra-se em [server/db/schema.sql](../server/db/schema.sql).

```mermaid
erDiagram
    SUPPLIERS ||--o{ USERS : "vincula login CNPJ"
    CARRIERS ||--o{ USERS : "vincula operador"
    SUPPLIERS ||--o{ WARRANTIES : "abre garantias"
    CARRIERS ||--o{ WARRANTIES : "realiza coleta/retorno"
    DEFECT_CODES ||--o{ WARRANTIES : "classifica falha e diagnostico"
    WARRANTIES ||--o{ AUDIT_LOGS : "gera trilha imutavel"

    USERS {
        string id PK
        string name
        string email UK
        string password_hash
        string role "FORNECEDOR | ANALISTA_QUALIDADE | TRANSPORTADORA | RECEBIMENTO_DOCAS | ADMIN"
        string title
        text signature
        string reverse_logistics_type "DISTRIBUIDOR_ENVIA | TRANSPORTADORA_RETIRA"
        boolean active
        string supplier_id FK
        string carrier_id FK
    }

    SUPPLIERS {
        string id PK
        string cnpj UK
        string company_name
        string trade_name
        string state
        string city
    }

    CARRIERS {
        string id PK
        string cnpj UK
        string company_name
        string trade_name
    }

    WARRANTIES {
        string id PK
        string protocol UK
        string supplier_id FK
        string carrier_id FK
        string status
        string product_line "TURBOS | THERMAL"
        string part_number
        string serial_number "N/A quando THERMAL"
        boolean disassembly_acknowledged
        string invoice_preview_status
        real invoice_preview_total_value
        real invoice_preview_ipi_value
        real invoice_preview_icms_value
        string warranty_invoice_number
        string warranty_invoice_cfop "5949 SP | 6949 outros"
        real warranty_invoice_unit_price
        string sap_inbound_order_number
        string sap_inbound_delivery_number
        string sap_inbound_billing_doc
        datetime physical_receipt_date "Inicio SLA 30d"
        string diagnostic_code
        text technical_opinion
        text customer_recommendations
        string warranty_result "PROCEDENTE | IMPROCEDENTE"
        boolean is_laudo_restricted
        string sap_order_number "Retorno/Saida"
        string sap_delivery_number "Retorno/Saida"
        string replacement_invoice_number
        string return_invoice_number
    }

    AUDIT_LOGS {
        string id PK
        string warranty_id FK
        string user_id
        string action
        text details
        datetime created_at
    }
```

---

## 5. Contratos de API REST de referência

| Módulo | Método e Rota | Perfis Autorizados | Função |
| :--- | :--- | :--- | :--- |
| Auth | `POST /api/auth/login` | Público | Autenticação JWT (`scrypt` com salt) por e-mail ou prefixo |
| Auth | `GET /api/auth/me`, `PUT /api/auth/me/profile` | Autenticado | Dados do usuário logado e atualização de assinatura digital |
| Usuários | `GET / POST /api/users`, `PUT /api/users/:id`, `POST /api/users/:id/toggle-status` | `ADMIN` | Gestão de logins, perfis (inclui `RECEBIMENTO_DOCAS`), logística reversa e status |
| Fornecedor | `GET / POST /api/fornecedor/warranties`, `GET / PUT /api/fornecedor/warranties/:id` | `FORNECEDOR`, `ADMIN` | Listagem isolada por tenant, criação (Thermal sem S/N + termo de desmontagem) |
| Fornecedor | `POST /api/fornecedor/warranties/:id/upload-previa-nf` | `FORNECEDOR`, `ADMIN` | 1ª etapa fiscal: envio da Prévia da NF (PDF/print + Total, Impostos, IPI, ICMS) |
| Fornecedor | `POST /api/fornecedor/warranties/:id/upload-nf` (alias `/vincular-nf`) | `FORNECEDOR`, `ADMIN` | 2ª etapa fiscal: envio da NF Oficial SEFAZ com pré-validação BCA0924 |
| Fornecedor | `POST /api/fornecedor/warranties/:id/enviar-peca` | `FORNECEDOR`, `ADMIN` | Despacho direto pelo distribuidor (quando `DISTRIBUIDOR_ENVIA`) |
| Fornecedor | `POST /api/fornecedor/warranties/:id/reenviar-fotos` | `FORNECEDOR`, `ADMIN` | Reenvio de evidências após recusa na triagem |
| Fornecedor | `GET /api/fornecedor/defect-codes`, `GET /api/fornecedor/vehicle-applications` | `FORNECEDOR`, `ADMIN` | Catálogos dinâmicos oficiais |
| Qualidade | `GET /api/qualidade/warranties`, `GET /api/qualidade/kpis` | `ANALISTA_QUALIDADE`, `RECEBIMENTO_DOCAS`, `ADMIN` | Cockpit, busca, cálculo de SLA em tempo real e indicadores |
| Qualidade | `GET /api/qualidade/carriers`, `GET /api/qualidade/defect-codes` | `ANALISTA_QUALIDADE`, `RECEBIMENTO_DOCAS`, `ADMIN` | Catálogos dinâmicos de transportadoras e diagnósticos |
| Qualidade | `POST /api/qualidade/warranties/:id/triagem`, `/recusar-fotos` | `ANALISTA_QUALIDADE`, `ADMIN` | Triagem visual com campos abertos complementares |
| Qualidade | `POST /api/qualidade/warranties/:id/validar-previa-nf` | `ANALISTA_QUALIDADE`, `ADMIN` | Aprovação ou rejeição da 1ª etapa (Prévia da NF) |
| Qualidade | `POST /api/qualidade/warranties/:id/validar-fiscal`, `/codigos-sap-entrada` | `ANALISTA_QUALIDADE`, `RECEBIMENTO_DOCAS`, `ADMIN` | Auditoria da NF Oficial (aprovar ou rejeitar) + Pedido/Delivery/Doc. Faturamento SAP |
| Qualidade | `POST /api/qualidade/warranties/:id/recebimento-fisico` (alias `/receber-fisicamente`) | `ANALISTA_QUALIDADE`, `RECEBIMENTO_DOCAS`, `ADMIN` | Confirmação física nas docas de Itatiba (inicia SLA de 30 dias) |
| Qualidade | `POST /api/qualidade/warranties/:id/bancada-analise`, `/emitir-laudo` | `ANALISTA_QUALIDADE`, `ADMIN` | Diagnóstico, recomendações ao cliente, até 20 fotos e emissão do laudo (`is_laudo_restricted` para procedentes) |
| Qualidade | `POST /api/qualidade/warranties/:id/autorizar-troca`, `/gerar-credito` | `ANALISTA_QUALIDADE`, `ADMIN` | Autorização de substituição ou crédito financeiro de exceção |
| Qualidade | `POST /api/qualidade/warranties/:id/atualizar-fluxo-entrega`, `/devolucao` | `ANALISTA_QUALIDADE`, `ADMIN` | Registro SAP de retorno (`Pedido SAP`, `Delivery`, `NF Retorno`, `Data NF`, `Transportadora`) para procedentes e improcedentes |
| Qualidade | `POST /api/qualidade/warranties/:id/notas-internas` | `ANALISTA_QUALIDADE`, `ADMIN` | Anotações técnicas internas de uso restrito |
| Qualidade | `GET /api/qualidade/warranties/export`, `GET /api/qualidade/credits/export` | `ANALISTA_QUALIDADE`, `ADMIN` | Exportação bruta CSV/Excel UTF-8 para Power BI e integração SAP |
| Transportadora | `GET /api/transportadora/shipments`, `/agendar`, `/registrar-ocorrencia`, `/confirmar-coleta`, `/confirmar-entrega`, `/confirmar-devolucao` | `TRANSPORTADORA`, `ADMIN` | Ciclo completo de coleta reversa e entrega de devolução |
| Comum | `GET /api/warranties/:id/laudo`, `GET /api/warranties/:id/audit-trail`, `GET /api/warranties/notifications` | Autenticado | Visualização do Laudo Form PIG (ou Comunicado Oficial quando `PROCEDENTE` e `view=customer`), trilha de auditoria e notificações |
| Upload | `POST /api/upload`, `POST /api/upload/presign`, `POST /api/upload/parse-nfe-xml` | Autenticado | Upload de mídia/PDF, URLs pré-assinadas e parser oficial de XML NF-e SEFAZ |

### Layout da exportação CSV para Power BI (`GET /api/qualidade/warranties/export`)
Arquivo UTF-8 com BOM, delimitador `;` e datas ISO `YYYY-MM-DD` (eliminando erros de inversão de data do Excel):
`Protocolo;Status;Data_Abertura;Linha_Produto;Part_Number;Numero_Serie;Distribuidor;CNPJ_Distribuidor;UF;NF_Compra;Data_NF_Compra;NF_Venda;Data_NF_Venda;Previa_Valor_Total;Previa_Total_Impostos;Previa_IPI;Previa_ICMS;NF_Remessa;Data_NF_Remessa;CFOP;Valor_Unitario_NF;SAP_Pedido_Entrada;SAP_Delivery_Entrada;SAP_Doc_Faturamento_Entrada;Data_Recebimento_Docas;SLA_Dias_Restantes;SLA_Status;Codigo_Defeito_Reclamado;Codigo_Diagnostico_Engenharia;Resultado_Laudo;Data_Laudo;SAP_Pedido_Retorno;SAP_Delivery_Retorno;NF_Retorno_Saida;Data_NF_Retorno;Transportadora_Retorno`

---

## 6. Lacunas conhecidas do protótipo e recomendações para a versão final de produção

1. **Banco de dados transacional real (isolado na VPS):** Substituir o banco JSON em memória ([server/db/database.js](../server/db/database.js)) por PostgreSQL ou SQL Server usando [server/db/schema.sql](../server/db/schema.sql) com `SERIAL`/`SEQUENCE` real para geração atômica de protocolos `BW-YYYY-XXXX`, chaves estrangeiras rígidas e migrations versionadas. **Regra de infraestrutura compartilhada:** a VPS já hospeda outro sistema em produção na porta `3000` usando PostgreSQL 16 na porta `5432`; utilize um container Docker dedicado (ex.: `127.0.0.1:5433`) ou um database + role não-superusuário exclusivo no PostgreSQL 16 (nunca usar o superusuário `postgres` nem o mesmo banco), mantendo o Portal BorgWarner na porta `3001`. Vide [docs/DEPLOY_AUTOMATICO_VPS.md](DEPLOY_AUTOMATICO_VPS.md).
2. **Storage de arquivos em domínio aprovado pela BorgWarner:** Hospedar o storage (Azure Blob, S3 privado ou servidor interno BorgWarner) sob o mesmo domínio corporativo ou subdomínio liberado no proxy da fábrica, garantindo upload de fotos, vídeos (até 100 MB), prévias PDF e XMLs sem bloqueio de firewall.
3. **Autenticação e controle de acesso mais estritos:**
   * Na rota `GET /api/warranties/:id/laudo`, validar o token JWT no cabeçalho/cookie em produção e deduzir automaticamente pelo `req.user.role` (sem depender de query param `view=customer`) se o solicitante é `FORNECEDOR` (forçando o Comunicado Oficial quando `PROCEDENTE` e validando `w.supplier_id === req.user.supplier_id`).
   * Restringir o perfil `RECEBIMENTO_DOCAS` estritamente às rotas de leitura da fila de recebimento, códigos SAP de entrada e confirmação física nas docas (sem acesso à bancada técnica ou emissão de laudo).
   * Remover as rotas de troca rápida de demonstração (`/api/auth/demo-users` e `/api/auth/demo-switch`) e a senha padrão `123456` em produção.
4. **Notificações por e-mail transacional:** Disparo real de e-mails ao distribuidor nos marcos chave (Triagem Aprovada -> Enviar Prévia; Prévia Aprovada -> Emitir NF Oficial; NF Oficial Reprovada; Garantia Procedente -> Comunicado de Substituição; Garantia Improcedente -> Laudo e NF de Retorno).
5. **Frontend componentizado:** Migrar a SPA monolítica ([server/public/app.js](../server/public/app.js)) para uma arquitetura modular (ex.: React/Next.js/Vue/Angular + TypeScript) com testes de componente e E2E de navegador.
6. **Integração direta futura com SAP e Power BI:** Prever API autenticada (OAuth2 / API Key de serviço) para leitura direta pelo Power BI e eventual sincronização dos números de Pedido, Delivery e Documento de Faturamento com o SAP da BorgWarner.
