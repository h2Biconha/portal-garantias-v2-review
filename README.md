> Cópia temporária para avaliação técnica. Usa dados e credenciais de demonstração; não configure dados reais nem publique como ambiente de produção sem revisão e homologação da TI.

# Portal de Garantias BorgWarner do Brasil

Protótipo funcional validado em operação experimental com a Engenharia de Qualidade da planta de Itatiba/SP da BorgWarner do Brasil. **Status: não liberar para uso empresarial ainda.** Há um adapter PostgreSQL experimental, mas ele e o armazenamento privado de anexos ainda não foram homologados para produção. Este repositório serve como referência executável dos fluxos e regras até essas etapas serem concluídas.

Consulte [ENTREGA_TI.md](ENTREGA_TI.md) para o status de prontidão, verificações executadas e bloqueios de go-live.

## Guia rápido de leitura

| Documento | Público | Finalidade |
| :--- | :--- | :--- |
| [docs/HANDOFF_ARQUITETURA_E_NEGOCIO.md](docs/HANDOFF_ARQUITETURA_E_NEGOCIO.md) | Engenharia / Arquitetura / Desenvolvimento | Especificação completa e agnóstica de tecnologia: regras de negócio invioláveis, máquina de estados, dicionário de dados, contratos REST, layout Power BI e lacunas do protótipo para produção. |
| [GUIA_DESENVOLVIMENTO.md](GUIA_DESENVOLVIMENTO.md) | Engenharia e desenvolvimento | Diretrizes operacionais e regras de domínio que não podem ser violadas durante refatoração ou evolução. |
| [server/db/schema.sql](server/db/schema.sql) | Banco de Dados / Backend | Esquema SQL relacional de referência refletindo todas as entidades, status, perfis e colunas do protótipo finalizado. |
| [docs/DEPLOY_AUTOMATICO_VPS.md](docs/DEPLOY_AUTOMATICO_VPS.md) | DevOps / Infra | Passo a passo para configurar deploy automático na VPS ao atualizar a branch `main` via GitHub Actions. |

## Escopo funcional validado no protótipo

O portal integra ponta a ponta os quatro papéis operacionais do ciclo de garantias automotivas (Turbos e Thermal):

1. **Distribuidor / Fornecedor (`FORNECEDOR`):** Abertura de garantia com os 17 campos da planilha oficial de campo, regra automática de `N/A` no Número de Série para linha `THERMAL`, Termo de Ciência de Desmontagem com assinatura virtual, envio de fotos e vídeos (até 100 MB), fluxo fiscal em 2 etapas (1º Prévia da NF com impostos para validação no SAP -> 2º NF Oficial emitida no SEFAZ), acompanhamento de coleta/envio e visualização do resultado (Laudo Form PIG para improcedentes ou Comunicado Oficial de Substituição para procedentes).
2. **Engenharia de Qualidade Itatiba (`ANALISTA_QUALIDADE`):** Cockpit de SLA de 30 dias disparado no recebimento físico em Itatiba, triagem visual preliminar com campos abertos complementares, validação da Prévia da NF e da NF Oficial com registro dos códigos SAP de entrada (`Pedido de Entrada`, `Delivery` e `Documento de Faturamento`), bancada técnica com recomendações ao cliente, recorte/zoom (`crop`) de fotos, até 20 fotos por laudo, sigilo interno de laudos `PROCEDENTES`, fluxo pós-laudo SAP de retorno tanto para `PROCEDENTE` quanto para `IMPROCEDENTE`, e exportação bruta CSV/Excel para Power BI.
3. **Recebimento / Portaria nas Docas (`RECEBIMENTO_DOCAS`):** Conferência física de chegada na planta de Itatiba, registro dos códigos SAP de entrada e disparo do relógio oficial de SLA de 30 dias.
4. **Transportadora Homologada (`TRANSPORTADORA`) e Administração (`ADMIN`):** Agendamento de coleta reversa, registro de ocorrências, CT-e/rastreio, entrega nas docas, gestão centralizada de usuários, assinatura digital desenhada e controle do modelo de logística reversa por CNPJ.

## Como rodar o protótipo localmente

Pré-requisito: Node.js 20 ou superior (testado em Node.js 22).

```bash
# 1. Instalar dependências (raiz e servidor)
npm install
npm --prefix server install

# 2. Copiar variáveis de ambiente de exemplo (opcional em desenvolvimento)
cp .env.example .env

# 3. Iniciar o servidor (porta padrão 3001)
npm start
```

Acesse `http://localhost:3001` no navegador.

Em desenvolvimento (`NODE_ENV !== 'production'`), o sistema funciona sem `.env` usando banco JSON local e segredo JWT efêmero em memória. O adapter PostgreSQL existente é experimental, não foi homologado contra uma instância real e não deve ser usado para dados de produção. O plano, schema e importador de dados estão descritos em [docs/POSTGRESQL_PREPARACAO.md](docs/POSTGRESQL_PREPARACAO.md).

## Credenciais de demonstração (base seed)

As credenciais abaixo existem somente para demonstração local/testes. Não exponha a instância de demonstração em uma rede pública nem reutilize esses dados:

| Perfil | E-mail de Acesso | Finalidade na Demonstração |
| :--- | :--- | :--- |
| `ADMIN` | `admin@borgwarner.com` | Gestão de usuários, perfis, logística reversa e auditoria global |
| `ANALISTA_QUALIDADE` | `rafael.nunes@borgwarner.com` | Triagem visual, fiscal SAP, bancada técnica, laudos e exportação Power BI |
| `FORNECEDOR` (SP - CFOP `5949`) | `contato@distribuidorapaulista.com.br` | Abertura de garantias, Prévia NF, NF Oficial SP e acompanhamento |
| `FORNECEDOR` (PR - CFOP `6949`) | `garantias@cbdautomotiva.com.br` | Abertura interestadual, validação estrita de CFOP `6949` |
| `TRANSPORTADORA` | `operacoes@logex.com.br` | Agendamento, coleta, ocorrências e entrega nas docas de Itatiba |

Novos usuários com perfil `RECEBIMENTO_DOCAS` podem ser criados diretamente no módulo de Gestão de Usuários autenticado como `ADMIN`.

## Validação sintática e suíte de testes

```bash
# Validação sintática AST (todos os .js e scripts inline de .html)
npm run validate:syntax

# Suíte completa automatizada (API, Novas Funcionalidades, E2E 5 Jornadas, Interativas e limpeza)
npm run test:all

# Testes complementares específicos
node server/test-bench-dynamic-diagnosis.js
node server/test-user-requirements.js
```

## Estrutura principal do repositório

```text
.
├── .env.example                          # Modelo de variáveis de ambiente
├── .github/workflows/ci.yml              # CI automático (AST + suíte completa em push/PR na main)
├── .github/workflows/deploy-vps.yml      # CD automático para a VPS em todo push na main
├── GUIA_DESENVOLVIMENTO.md               # Regras de negócio e desenvolvimento
├── docs/
│   ├── HANDOFF_ARQUITETURA_E_NEGOCIO.md  # Especificação mestre para a versão final de produção
│   └── DEPLOY_AUTOMATICO_VPS.md          # Guia de configuração de deploy contínuo na VPS
├── server/
│   ├── config.js                         # Configurações corporativas e loader seguro de .env
│   ├── server.js                         # Servidor Express e roteamento modular
│   ├── db/
│   │   ├── database.js                   # Motor relacional em memória/JSON do protótipo
│   │   ├── schema.sql                    # Esquema SQL relacional de referência para produção
│   │   ├── seed.js                       # Carga inicial (2.000 fornecedores, catálogos e demos)
│   │   ├── defectCatalog.js              # Catálogo oficial de defeitos reclamados e diagnósticos
│   │   └── defect_catalog_data.json      # Dados estruturados extraídos da planilha BorgWarner
│   ├── middleware/auth.js                # Autenticação JWT e RBAC por perfil
│   ├── routes/                           # auth, fornecedor, qualidade, transportadora, warranties, upload, users
│   ├── services/                         # fiscalValidator, slaCalculator, laudoGenerator, supabaseStorage, svgDiagrams
│   └── public/                           # SPA corporativo (index/login/fornecedor/qualidade/transportadora/laudo)
└── Solicitação de envio de peças para garantia.xls  # Planilha de referência original de campo
```

