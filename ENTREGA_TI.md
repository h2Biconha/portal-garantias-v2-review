# Entrega técnica para TI

**Revisão:** 02/12/2026
**Status de go-live:** **BLOQUEADO — não iniciar uso com dados reais**

## O que está comprovado nesta cópia

- Validação sintática AST do backend e HTML: aprovada.
- Suíte automatizada oficial: API, fiscais, RBAC, fluxos E2E, teste específico de sessão de documentos, concorrência, isolamento multi-tenant, diagnóstico e funções interativas aprovados.
- Carga local: 2.000 requisições simultâneas com 100% de sucesso; testes de IDOR concorrente sem vazamentos.
- Dependências: as verificações `npm audit` anteriores do pacote raiz e backend passaram sem vulnerabilidades conhecidas. A rechecagem desta revisão não pôde consultar o registro npm por indisponibilidade de rede.
- A interface não persiste JWT no `localStorage`: a sessão do navegador usa cookie `HttpOnly`, `SameSite=Strict`, com proteção de origem/CSRF nas alterações.
- JWT de sessão não é enviado na URL para abrir laudos. A autorização temporária é `HttpOnly`, `SameSite=Strict`, limitada a uma garantia e válida por cinco minutos; anexos fora dessa garantia são recusados.
- Respostas de anexos privados usam `Cache-Control: private, no-store`; o laudo pode ser exibido no iframe da própria aplicação sem permitir enquadramento por outros sites.

Essas verificações cobrem o protótipo local com dados de teste. Não comprovam o comportamento em infraestrutura empresarial.

## Bloqueios que impedem início imediato de uso

1. Há um adaptador PostgreSQL em desenvolvimento, mas não está homologado para uso empresarial: carrega o conjunto de dados em memória, exige instância única e ainda depende de validação de atomicidade, concorrência, constraints e sequência de protocolos com banco real. Não habilitar o serviço no Compose; ele está no perfil `runtime-adapter-pending`.
2. A aplicação não foi testada contra uma instância PostgreSQL real. A máquina de revisão não dispõe de Docker nem de `psql` para executar essa homologação.
3. Anexos ainda usam diretório local. Falta o serviço privado aprovado pela TI, com autorização, retenção, backup e recuperação testados.
4. A TI ainda não definiu provedor de identidade corporativa, política de MFA, hospedagem, domínio, TLS e armazenamento.
5. Falta homologação de ponta a ponta na infraestrutura final e aceite formal de TI, Fiscal, Qualidade e Operação.

## Portão obrigatório antes do go-live

Não habilitar tráfego de usuários nem dados reais até que todos os itens abaixo tenham evidência anexada ao ticket de mudança:

- Refatoração/homologação do adaptador PostgreSQL com gravações transacionais corretas, migrações versionadas, restrições, sequência de protocolos e concorrência testadas com PostgreSQL real. A implementação em memória atual não atende a este portão.
- Armazenamento privado e durável de anexos, controle de acesso por garantia, política de retenção e teste de restauração.
- Provedor de identidade e MFA conforme política corporativa; contas iniciais sem senha padrão e com rotação verificada.
- HTTPS, segredos no cofre corporativo, firewall, permissões mínimas, logs/alertas e backup/restore aprovados.
- Testes de segurança independentes, inclusive IDOR, escalada de privilégio, uploads inválidos, exposição de laudos e abuso de login.
- Teste de aceitação com usuários e cenários reais de cada perfil; aceite explícito das áreas responsáveis.
- Release único congelado, hash SHA-256 registrado e suíte repetida nessa mesma release.

## Instrução de operação atual

Usar somente a revisão local isolada, sem dados pessoais, fiscais ou documentos reais. Não iniciar a aplicação com `NODE_ENV=production`: o bloqueio atual é intencional e evita operar com persistência inadequada.
