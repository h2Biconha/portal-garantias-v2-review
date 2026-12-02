# Guia de atualização automática da VPS e isolamento de produção

## Como funciona a atualização automática (com proteção para outros sistemas na VPS)

O workflow ativo em [.github/workflows/deploy-vps.yml](../.github/workflows/deploy-vps.yml) executa em todo `push` na branch `main` (e manualmente em **Actions -> Deploy VPS -> Run workflow**) com travas explícitas para nunca afetar outros projetos hospedados na mesma máquina (como o `3sist`):

1. **Verificação (`verify`):** baixa a branch `main`, instala dependências e executa `validate_syntax.js` + `test:all`. Se qualquer teste falhar, o deploy é abortado.
2. **Diretório travado (`/var/www/borgwarner-garantia`):** o workflow bloqueia automaticamente o deploy se `VPS_APP_DIR` divergir de `/var/www/borgwarner-garantia` e executa `rsync` **estritamente dentro dessa pasta**, preservando:
   * `.env` (variáveis de ambiente de produção da VPS);
   * `server/db/borgwarner_garantias.json` (dados atuais na VPS);
   * `server/public/uploads/` (evidências, fotos, vídeos e PDFs enviados).
3. **Sem execução de hooks arbitrários:** o workflow **não** executa scripts genéricos enviados por commit. Ele apenas instala dependências de produção, reinicia exclusivamente o processo `borgwarner-garantia` no PM2 (`pm2 restart borgwarner-garantia --update-env`) e valida `http://127.0.0.1:3001/api/health`.

---

## Configuração dos Secrets no GitHub (única etapa manual)

Cadastre os secrets abaixo em **GitHub -> Settings -> Secrets and variables -> Actions -> New repository secret** (ou execute via `gh secret set`):

| Secret | Descrição |
| :--- | :--- |
| `VPS_HOST` | Endereço IP ou domínio da VPS |
| `VPS_USER` | Usuário SSH da VPS |
| `VPS_SSH_KEY` | Conteúdo integral da chave privada SSH (`~/.ssh/id_rsa_vps`) |
| `VPS_APP_DIR` | `/var/www/borgwarner-garantia` (opcional; travado no workflow) |

---

## Isolamento obrigatório de Banco de Dados na VPS compartilhada

Esta VPS já executa outro sistema em produção (`3sist` na porta `3000`, utilizando PostgreSQL 16 na porta `127.0.0.1:5432`). Ao migrar o Portal de Garantias BorgWarner para banco de dados relacional definitivo, **siga obrigatoriamente uma das duas opções de isolamento abaixo**:

### Opção 1 (Mais isolada e recomendada): Container Docker dedicado
A VPS já possui `docker.service` ativo. Suba o banco de dados do Portal de Garantias em um container isolado com:
* Porta vinculada apenas a `127.0.0.1:5433` (nunca `5432`, que pertence ao PostgreSQL do host);
* Volume persistente exclusivo (`bw_pg_data`);
* Limite explícito de memória/CPU (ex.: `--memory=512m`) para nunca disputar recursos com o `3sist`.

### Opção 2 (PostgreSQL 16 do host com usuário restrito): Database e Role dedicados
Se optar por usar o PostgreSQL 16 já instalado em `127.0.0.1:5432`, **nunca use o superusuário `postgres` nem compartilhe o banco do `3sist`**. Crie um banco e um usuário sem privilégios globais com acesso exclusivo ao banco da BorgWarner:

```sql
CREATE USER bw_garantias_app WITH PASSWORD 'SENHA_FORTE_EXCLUSIVA' NOSUPERUSER NOCREATEDB NOCREATEROLE;
CREATE DATABASE borgwarner_garantias OWNER bw_garantias_app;
REVOKE ALL ON DATABASE borgwarner_garantias FROM PUBLIC;
GRANT CONNECT, TEMPORARY ON DATABASE borgwarner_garantias TO bw_garantias_app;
```

Em seguida, configure `DATABASE_URL` exclusivamente no `/var/www/borgwarner-garantia/.env` usando `bw_garantias_app`. Assim, mesmo que uma migration ou reset seja executado no projeto BorgWarner, o PostgreSQL bloqueia fisicamente qualquer acesso ou impacto ao banco do `3sist`.
