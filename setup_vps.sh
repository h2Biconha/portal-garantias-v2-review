#!/usr/bin/env bash
set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then echo "Execute como root ou via sudo."; exit 1; fi
apt-get update
apt-get install -y curl git ufw openssl postgresql-16 postgresql-client-16
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs
npm install --global pm2
install -d -m 750 /var/www/borgwarner-garantia/server/private_uploads /var/www/borgwarner-garantia/logs
cd /var/www/borgwarner-garantia
npm ci --omit=dev
npm ci --prefix server --omit=dev
if [[ ! -f .env.production ]]; then
  cp .env.production.example .env.production
  sed -i "s/^JWT_SECRET=.*/JWT_SECRET=$(openssl rand -hex 32)/" .env.production
  chmod 600 .env.production
  echo "Defina POSTGRES_PASSWORD e INITIAL_ADMIN_PASSWORD em .env.production antes de continuar."
  exit 0
fi
systemctl enable --now postgresql
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup systemd -u root --hp /root >/tmp/borgwarner-pm2-startup.txt
echo "Instalacao concluida. Consulte /tmp/borgwarner-pm2-startup.txt para o comando de boot."
