#!/bin/sh
# Выложить превью River Club на river.uchetgram.ru (tipa-prod). Запуск: sh deploy/preview.sh
# Один раз до первого запуска: в Cloudflare (зона uchetgram.ru) A-запись river → 217.199.252.14, DNS only;
# на сервере: cp deploy/nginx-preview.conf → /etc/nginx/sites-available/river.uchetgram.ru, ln -s в sites-enabled,
# nginx -t && systemctl reload nginx && certbot --nginx -d river.uchetgram.ru
set -e
cd "$(dirname "$0")/.."
grep -q "PREVIEW = true" src/data/site.ts || { echo "PREVIEW должен быть true для превью"; exit 1; }
npm run build
ssh tipa-prod 'mkdir -p /var/www/river-preview'
rsync -az --delete dist/ tipa-prod:/var/www/river-preview/
ssh tipa-prod 'find /var/www/river-preview -type d -exec chmod 755 {} + && find /var/www/river-preview -type f -exec chmod 644 {} +'
echo "Готово: https://river.uchetgram.ru/"
