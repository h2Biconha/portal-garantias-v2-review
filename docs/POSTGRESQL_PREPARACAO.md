# Preparar a mudança para PostgreSQL

> **Estado do runtime:** experimental e bloqueado para uso real. Não habilitar o perfil Docker da aplicação. A aprovação das suítes atuais usa o repositório de teste e não valida transações contra PostgreSQL.

O backend ainda expõe rotas sobre repositório síncrono em memória/JSON. Existe um adaptador PostgreSQL experimental, mas ainda não está homologado: ele carrega tabelas em memória, restringe o processo a uma única instância e não pode ser considerado armazenamento empresarial até validar atomicidade, concorrência, sequência/idempotência e recuperação com PostgreSQL real. O serviço app no Compose continua desativado por perfil.

## O que foi preparado

- Esquema PostgreSQL em `server/db/schema.sql`, com ordem correta das FKs, tabelas de arquivo, campos de sessão e `extra_json` para preservar campos que ainda não têm coluna dedicada.
- Driver oficial `pg` no `server/package.json` e lockfile.
- Importador JSON transacional. Ele não seleciona a base operacional implicitamente, exige `DB_FILE` e `DATABASE_URL`, roda em prévia por padrão, e só grava com sinalizadores explícitos. Conflitos cancelam a transação inteira.
- `docker-compose.yml` mantém o serviço app no perfil `runtime-adapter-pending`; `.dockerignore` impede incluir `.env`, banco JSON local, backups e anexos no contexto da imagem.
- Remoção do antigo `server/postgres_migration.sql`, que era um dump de INSERTs de demonstração com hashes de senhas e não deve ser executado como schema de produção.

## Migração controlada de dados

1. Faça backup consistente da base JSON e proteja-o conforme a política da organização.
2. Suba um PostgreSQL vazio, aprovado pela TI, e defina `DATABASE_URL` por variável segura. Para TLS, defina `PGSSL=true`.
3. Aponte `DB_FILE` à cópia autorizada e higienizada do JSON. Não importe a base de demonstração nem uma cópia contendo segredos/contas de teste.
4. Confira a prévia: `npm.cmd --prefix server run migrate:postgres`.
5. Após validar contagens e conteúdo com o responsável pelos dados, execute `npm.cmd --prefix server run migrate:postgres -- --apply --confirm=IMPORTAR_JSON_PARA_POSTGRES`.
6. Valide contagens, FKs, login, isolamento multi-tenant, laudos e anexos em ambiente de homologação. Preserve o JSON original em backup protegido até o aceite formal.

## O que ainda falta para a troca do app

É necessário refatorar as rotas e serviços para API assíncrona/transacional, implementar concorrência/locking e idempotência no PostgreSQL, testar migração com PostgreSQL real, revisar migrações de esquema, configurar pool/TLS/backup/monitoramento e executar aceite de TI e negócio. Até isso terminar, mantenha `NODE_ENV` diferente de `production` apenas em ambientes de revisão e não rode o produto com dados reais usando JSON.
