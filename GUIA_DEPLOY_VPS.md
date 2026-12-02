# Guia de implantação na VPS

## Requisitos

Ubuntu 22.04/24.04 ou Debian 12, 2 vCPU, 4 GB RAM, 40 GB SSD, acesso SSH e domínio apontado para a VPS.

## Docker

1. Copie `.env.production.example` para `.env.production` e preencha os segredos.
2. Execute `docker compose up -d --build`.
3. Verifique `docker compose ps` e `curl http://127.0.0.1:3001/api/health`.

## Instalação direta

1. Copie o repositório para `/var/www/borgwarner-garantia`.
2. Execute `sudo bash setup_vps.sh`.
3. Preencha o `.env.production` e execute `pm2 restart borgwarner-garantia --update-env`.

## Nginx e HTTPS

Copie `nginx.conf.example` para `/etc/nginx/sites-available/borgwarner-garantia`, habilite o site, valide com `nginx -t` e reinicie o Nginx. Emita o certificado com Certbot após validar o DNS.

## Operação

- Status: `pm2 status`
- Logs: `pm2 logs borgwarner-garantia`
- Reinício: `pm2 restart borgwarner-garantia --update-env`
- Backup: `npm --prefix server run backup:db`
- Validação: `npm --prefix server run validate:syntax` e `npm --prefix server run test:all`

Troque imediatamente a senha inicial do administrador após o primeiro acesso.
