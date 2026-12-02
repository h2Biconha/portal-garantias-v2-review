# Briefing para reunião final com TI

**Projeto:** Portal de Garantias BorgWarner
**Objetivo da reunião:** definir a arquitetura corporativa e as condições para colocar o portal em uso real.
**Importante:** o portal ainda não está liberado para dados reais. As decisões desta reunião são necessárias para concluir implementação, homologação e go-live.

## Resumo para apresentar em 1 minuto

O Portal de Garantias organiza digitalmente o processo que hoje depende de formulários, e-mails e acompanhamento manual. O fornecedor abre a solicitação e envia documentos; Qualidade faz a triagem, valida notas fiscais, registra a análise técnica e emite o laudo; Transportadora e Docas atualizam coleta, entrega e recebimento; Administração controla usuários e acompanha os registros. O sistema aplica regras do processo, controla acesso por perfil e mantém o histórico da garantia.

Já existe um protótipo funcional com os fluxos principais implementados. A suíte automatizada local passou, incluindo fluxos ponta a ponta, controles de acesso e 2.000 requisições de teste sem falhas. Esses testes usam ambiente e dados de teste: **não comprovam a operação em infraestrutura da empresa**.

Para começar a usar com segurança, falta definir a infraestrutura corporativa e concluir a integração homologada com banco, armazenamento de anexos, identidade e monitoramento. Portanto, a reunião deve sair com responsáveis, padrões e próximos passos; não é ainda uma autorização para colocar o portal em produção.

## O que o portal faz

- **Fornecedor/distribuidor:** abre e acompanha garantias, envia dados fiscais e evidências.
- **Qualidade:** faz triagem, valida documentação, registra diagnóstico e resultado, gera laudos e acompanha SLA.
- **Transportadora:** registra coleta, ocorrências, rastreio e entrega.
- **Recebimento/Docas:** confirma a chegada física e dá início ao SLA de análise.
- **Administração:** gerencia contas, perfis e acessos.

As regras demonstradas incluem fluxo fiscal por etapa, regras de CFOP conforme origem, isolamento de dados por fornecedor, análise técnica, laudos e histórico de auditoria. As regras do protótipo ainda precisam de aceite dos donos do processo e de homologação com dados/cenários aprovados pela empresa.

## Estado atual, em linguagem simples

| Tema | Estado atual | O que precisamos da TI |
|---|---|---|
| Aplicação | Protótipo funcional; execução local e suíte automatizada passaram. | Definir ambiente e processo de implantação. |
| Banco | Existe schema e um adapter experimental; ainda não foi homologado em PostgreSQL real e mantém dados em memória. | Definir serviço/versão PostgreSQL e apoiar a implementação transacional e homologação. |
| Anexos | Fluxo de anexos existe, mas o armazenamento ainda não é a solução corporativa durável aprovada. | Definir storage privado, controles, retenção, backup e recuperação. |
| Login | Há login próprio e controles de sessão; ainda não integra identidade corporativa. | Definir SSO/IdP, MFA, ciclo de vida e grupos/perfis. |
| Segurança | Foram adicionadas proteções de sessão, CSRF, isolamento de documentos e rate limit local. | Revisão de segurança, segredos, rede, logs, alertas e resposta a incidentes. |
| Operação | Compose mantém a aplicação desativada por padrão; go-live é intencionalmente bloqueado. | Definir hospedagem, domínio, TLS, suporte, backup e mudanças. |
| Testes | Suítes locais passam com dados de teste; não incluem ambiente empresarial real. | Disponibilizar homologação e critérios/aceites de negócio. |

## Perguntas para fazer à TI

1. **Onde a aplicação deve rodar?** Plataforma aprovada (cloud corporativa, Kubernetes, VM, plataforma interna), ambientes de desenvolvimento/homologação/produção e região/localização dos dados.
2. **Qual PostgreSQL usar?** Serviço gerenciado ou interno, versão suportada, endpoint/rede, TLS obrigatório, política de backup/PITR, alta disponibilidade e responsável pelo banco.
3. **Como armazenar anexos?** Serviço corporativo de objetos/arquivos, bucket/container privado, criptografia, limite de tamanho, retenção, backup e restauração. URLs devem ser privadas e temporárias.
4. **Qual identidade corporativa?** Provedor SSO (por exemplo, Microsoft Entra ID ou equivalente), protocolo (OIDC/SAML), MFA, grupos e mapeamento para os perfis do portal, provisionamento e desligamento de usuários.
5. **Qual domínio e publicação?** DNS, certificado/TLS, proxy/WAF, firewall, allowlist de origens/CORS e exposição interna ou externa a fornecedores e transportadoras.
6. **Como guardar segredos?** Cofre corporativo, identidade de serviço, rotação e responsáveis. Não enviar segredos por e-mail/chat nem colocar no repositório.
7. **Quais logs e alertas são obrigatórios?** Centralização, retenção, dados que não podem ser registrados (senhas, tokens, documentos), alertas, plantão e procedimento de incidente.
8. **Quais metas de operação?** Disponibilidade, RTO/RPO, janela de manutenção, capacidade esperada, limites de upload e plano de suporte.
9. **Como será a publicação?** Repositório/branch, CI/CD, aprovação de mudança, gestão de vulnerabilidades, rollback e congelamento/hash de release.
10. **Quais aprovações de negócio e segurança são exigidas?** Donos responsáveis por Fiscal, Qualidade, Operação/Docas, Segurança, Privacidade/LGPD e fornecedores externos.

## Perguntas prováveis e respostas sugeridas

### “O sistema já está pronto para produção?”

Ainda não para iniciar uso real. O protótipo e as suítes locais passaram, mas o adapter PostgreSQL é experimental e não foi validado contra um banco real; o storage corporativo e o SSO também não foram definidos. Precisamos fechar arquitetura e então implementar/homologar esses itens antes do go-live.

### “O que exatamente já foi testado?”

API e regras de negócio, perfis e isolamento entre fornecedores, fluxos ponta a ponta, sessão e acesso a documentos, além de uma carga local de 2.000 requisições sem falhas. Os testes usaram dados e infraestrutura locais; não equivalem a teste de carga ou segurança na rede corporativa.

### “Por que não usar o banco JSON ou o adapter atual?”

O banco JSON é adequado apenas para protótipo/testes. O adapter atual é experimental, carrega dados em memória e não foi provado para transações, concorrência, reinício, recuperação ou operação empresarial. Não é seguro iniciar com dados reais apoiado nele.

### “O portal já está integrado ao SSO/MFA corporativo?”

Não. A aplicação tem autenticação própria no protótipo, mas o provedor corporativo, MFA, grupos e ciclo de vida de contas ainda precisam ser definidos e integrados.

### “Onde ficam os PDFs, XMLs, fotos e vídeos?”

Há fluxo para anexos, mas a solução final de armazenamento privado, durável e com recuperação ainda precisa ser aprovada e implementada. Não usar o armazenamento local como destino de produção.

### “A TI precisa reconstruir o sistema?”

Não necessariamente. O protótipo serve como referência executável de telas, fluxos e regras. A TI deve avaliar a arquitetura alvo e decidir se evolui o código atual ou se reaproveita a especificação e reconstrói componentes que precisem atender aos padrões corporativos.

### “Há dados sensíveis ou dados reais nos testes?”

Os testes automatizados descritos usam dados de teste. Antes de compartilhar repositório ou pacote, TI deve revisar o conteúdo e o histórico do Git, pois versões antigas podem conter dados operacionais ou anexos que foram removidos da cópia atual. Não incluir esses dados em homologação sem autorização e higienização.

### “Qual é a estimativa para entrar no ar?”

Não é responsável estimar antes de definir banco, storage, identidade, hospedagem, requisitos de segurança e responsáveis. A reunião deve produzir essas decisões; depois a equipe técnica estima implementação, homologação e aceite.

### “O que impede ativar imediatamente?”

Persistência PostgreSQL segura e homologada, storage privado durável, SSO/MFA e configuração corporativa de produção. Também faltam testes na infraestrutura final e aceite das áreas donas do processo.

## Resultados que a pessoa deve trazer da reunião

Peça para registrar decisão, responsável e prazo para cada linha:

| Decisão/entrega | Definição da reunião | Responsável | Prazo |
|---|---|---|---|
| Plataforma e ambientes (dev/homologação/produção) |  |  |  |
| PostgreSQL: serviço, versão, TLS, rede e DBA |  |  |  |
| Storage privado: serviço, retenção, backup/restore |  |  |  |
| SSO/IdP, MFA, grupos e mapeamento de perfis |  |  |  |
| Domínio, DNS, TLS, WAF/proxy e acesso externo |  |  |  |
| Cofre de segredos e identidade de serviço |  |  |  |
| Logs, alertas, suporte e resposta a incidentes |  |  |  |
| CI/CD, repositório, aprovações e rollback |  |  |  |
| Requisitos de segurança, privacidade e retenção |  |  |  |
| Responsáveis por aceite de negócio e piloto |  |  |  |
| Critérios para liberar dados reais/go-live |  |  |  |

## Informações que precisamos receber da TI

Não é necessário obter senhas ou chaves na reunião. Precisamos dos nomes dos serviços, padrões, responsáveis e do processo seguro para receber acessos técnicos depois.

### 1. Hospedagem e ambientes

- Plataforma corporativa escolhida e equipe responsável por provisionar.
- Ambientes disponíveis: desenvolvimento, homologação e produção; como solicitar acesso a cada um.
- Região/localização onde dados e backups podem residir.
- Sistema operacional ou padrão de container, CPU/memória/disco inicial e limites de escala.
- Como será feita publicação, aprovação, rollback e janela de mudança.

### 2. Banco PostgreSQL

- Serviço aprovado, versão, host/endpoint e nomes dos bancos para homologação e produção.
- Método de conexão pela rede e exigência de TLS/certificado; nunca compartilhar senha em texto aberto.
- Processo para provisionar usuário de serviço com privilégios mínimos e guardar a credencial no cofre.
- DBA/responsável, política de backup/PITR, retenção, alta disponibilidade e procedimento de restauração testada.
- Volume inicial esperado, crescimento, concorrência de usuários e disponibilidade requerida.

### 3. Armazenamento de anexos

- Serviço aprovado (object storage ou equivalente), nomes dos ambientes/buckets e responsável.
- Como o backend obterá identidade de serviço e autorização privada de leitura/gravação.
- Tamanho máximo e tipos permitidos, criptografia, retenção e exclusão.
- Política de backup/replicação e evidência de teste de recuperação.
- Domínio de acesso, URLs temporárias e regra para não expor documentos publicamente.

### 4. Login corporativo e usuários externos

- Provedor de identidade e protocolo suportado (OIDC ou SAML), equipe responsável e processo para registrar o aplicativo.
- MFA obrigatório, política de sessão e fluxo de recuperação de conta.
- Grupos corporativos e mapeamento aprovado para ADMIN, Qualidade, Docas, Fornecedor e Transportadora.
- Como convidados externos (fornecedores/transportadoras) vão autenticar: SSO de convidados, contas B2B ou outra solução autorizada.
- Provisionamento, revisão periódica, bloqueio/desligamento e responsável por aprovar acessos.

### 5. DNS, rede e publicação externa

- Nome de domínio e responsável pelo DNS/certificado TLS.
- Se fornecedores e transportadoras acessarão a partir da internet; requisitos de WAF, proxy, VPN, firewall e proteção contra abuso.
- Regras de entrada/saída, portas, allowlists e CORS que o ambiente exige.
- Quem disponibiliza certificados e como serão renovados.

### 6. Segredos, segurança e privacidade

- Cofre aprovado para senhas, chaves e certificados; método de acesso sem colocar segredos em arquivos ou no Git.
- Requisitos de criptografia em trânsito e em repouso, varredura de imagem/dependências e processo de correção de vulnerabilidades.
- Testes ou avaliação de segurança obrigatórios antes do piloto e antes do go-live; equipe que fará e critérios de aprovação.
- Política de classificação, retenção e descarte de dados e documentos; responsável por privacidade/LGPD.
- Restrições sobre dados de produção em homologação e procedimento de mascaramento/higienização.

### 7. Operação, monitoramento e recuperação

- Plataforma de logs/alertas e equipe que recebe chamados; campos que não podem aparecer em logs.
- Metas de disponibilidade, RTO e RPO aprovados pelo negócio.
- Frequência e retenção de backups; responsável e data do teste de restauração.
- Runbook de indisponibilidade, incidentes de segurança e suporte fora do horário comercial.
- Responsável de aplicação e rota de suporte após a implantação.

### 8. Integrações e aceite do processo

- Confirmação se haverá integração com SAP, e-mail, ERP ou outros sistemas agora ou numa fase posterior; responsável, ambiente de teste e documentação/API.
- Donos de processo de Fiscal, Qualidade, Docas e Operação que validarão cada fluxo.
- Casos de teste de aceite, dados fictícios aprovados e critérios objetivos de aprovação.
- Plano de piloto, grupos de usuários, período de acompanhamento e critérios para ampliar o uso.
- Quem dá o aceite final técnico, de segurança e de negócio e quem autoriza o go-live.

### 9. Responsáveis e datas

- Nome e contato corporativo dos responsáveis de infraestrutura, banco, identidade, storage, segurança, suporte e negócio.
- Responsável e prazo para provisionar cada ambiente/serviço e liberar os acessos técnicos pelo canal seguro.
- Data da próxima revisão e decisão de go/no-go.

**Regra prática:** pedir identificadores e caminhos oficiais (endpoint, tenant, serviço, grupo, ticket e responsável); não pedir que alguém dite ou envie senha, token, chave privada ou segredo durante a reunião.

## Frase para encerrar a reunião

“O protótipo demonstra os fluxos e passou nos testes locais. Para permitir o uso empresarial, precisamos definir hoje os padrões corporativos de infraestrutura, identidade e armazenamento. Com essas decisões e responsáveis, a equipe conclui a integração e a homologação; só então solicitaremos a liberação do go-live.”

## Materiais de referência

- [Status técnico e bloqueios de go-live](../ENTREGA_TI.md)
- [Preparação e limitações do PostgreSQL](POSTGRESQL_PREPARACAO.md)
- [Checklist de produção](PRODUCAO.md)
