# Checklist de produção

## Configuração

1. A inicialização em produção está bloqueada. Há um adaptador PostgreSQL experimental, mas não homologado: ele carrega dados em memória e exige uma única instância. `DATABASE_URL` e o driver `pg` não bastam para declarar produção segura; valide atomicidade, concorrência, migrações, sequência de protocolos e recuperação com PostgreSQL real.
2. Antes de habilitar produção, refatore e valide as rotas para o repositório PostgreSQL assíncrono/transacional. Só então configure `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET` forte e único e `PORT`.
3. Configure `SUPABASE_URL`, `SUPABASE_KEY` e `SUPABASE_BUCKET` para armazenar XML, DANFE, fotos e vídeos.
4. Configure `INITIAL_ADMIN_EMAIL` e `INITIAL_ADMIN_PASSWORD` somente durante a implantação inicial; depois altere a senha pelo portal.
5. Nunca publique o arquivo `.env` nem as chaves de serviço.

## Preparação PostgreSQL

- Consulte [POSTGRESQL_PREPARACAO.md](./POSTGRESQL_PREPARACAO.md) para o schema corrigido e importador transacional JSON → PostgreSQL.
- O importador está em prévia por padrão e exige `DB_FILE`, `DATABASE_URL` e confirmação explícita para gravar. Use somente uma base autorizada/higienizada.
- O schema foi preparado para um banco PostgreSQL vazio; a migração/alteração de schemas já existentes ainda precisa de versionamento.
- O serviço `app` no Compose está em perfil `runtime-adapter-pending`; `docker compose up` prepara apenas o banco, não a aplicação.

## Banco e backup

- O banco JSON local pode ser copiado com `npm run backup:db`; ele é somente para desenvolvimento/testes e não é persistência de produção.
- Para restaurar, use `npm run restore:db -- caminho\do\backup.json`.
- Antes da publicação, migre o conteúdo para o banco definitivo e mantenha um backup externo automático.

## Segurança operacional

- Publique somente atrás de HTTPS.
- Restrinja acesso ao painel administrativo e ao bucket de arquivos.
- Configure rotação de segredos, logs e alertas de erro.
- Execute `npm run validate:syntax` e `npm run test:all` antes de cada publicação.
- A integração legada de Supabase foi desligada porque publicava anexos e snapshots. Se já houve uso, torne o bucket privado e invalide URLs/objetos antigos no painel do Supabase; a alteração no código não revoga objetos já publicados.
- Dados operacionais já removidos do índice continuam no histórico Git anterior. Antes de compartilhar/publicar o repositório, faça análise de histórico e rotação de credenciais; a limpeza do histórico compartilhado exige coordenação com os demais clones.
- Upload local é protegido pelo endpoint autenticado, mas não oferece persistência adequada para produção. Só reative armazenamento externo com bucket privado e autorização de leitura temporária.
