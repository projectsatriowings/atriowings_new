#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Atriowings Technologies — Hostinger VPS Deployment Script (Port 5030)
# Usage: chmod +x deploy.sh && ./deploy.sh
# ==============================================================================

APP_NAME="atriowings"
APP_PORT="5030"
PRIMARY_DOMAIN="atriowings.in"
REDIRECT_DOMAINS="atriowings.com www.atriowings.com www.atriowings.in"
ADMIN_EMAIL="info@atriowings.in"

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NGINX_CONF="/etc/nginx/sites-available/${APP_NAME}"
NGINX_LINK="/etc/nginx/sites-enabled/${APP_NAME}"

echo "==> Deploying ${APP_NAME} from ${APP_DIR} on port ${APP_PORT}..."

# Run privileged commands with sudo when not root
SUDO=""
if [ "$(id -u)" -ne 0 ]; then
  SUDO="sudo"
fi

# 1. Verify .env exists and is configured for production
if [ ! -f "${APP_DIR}/.env" ]; then
  echo "ERROR: ${APP_DIR}/.env not found!"
  echo "Create it from .env.example and set DATABASE_URL, AUTH_SECRET, and NEXT_PUBLIC_SITE_URL=\"https://${PRIMARY_DOMAIN}\""
  exit 1
fi

if grep -q 'NEXT_PUBLIC_SITE_URL="http://localhost' "${APP_DIR}/.env"; then
  echo "WARNING: NEXT_PUBLIC_SITE_URL in .env is still set to localhost!"
  echo "Update it to NEXT_PUBLIC_SITE_URL=\"https://${PRIMARY_DOMAIN}\" before going live."
fi

# 2. Install system prerequisites if missing (Ubuntu/Debian)
if ! command -v node >/dev/null 2>&1 || [ "$(node -v | cut -d. -f1 | tr -d 'v')" -lt 20 ]; then
  echo "==> Installing Node.js 22 LTS..."
  $SUDO apt-get update -y
  $SUDO apt-get install -y curl ca-certificates gnupg
  curl -fsSL https://deb.nodesource.com/setup_22.x | $SUDO -E bash -
  $SUDO apt-get install -y nodejs
fi

if ! command -v nginx >/dev/null 2>&1; then
  echo "==> Installing Nginx..."
  $SUDO apt-get update -y
  $SUDO apt-get install -y nginx
fi

if ! command -v certbot >/dev/null 2>&1; then
  echo "==> Installing Certbot..."
  $SUDO apt-get update -y
  $SUDO apt-get install -y certbot python3-certbot-nginx
fi

if ! command -v pm2 >/dev/null 2>&1; then
  echo "==> Installing PM2..."
  $SUDO npm install -g pm2
fi

# 3. Install dependencies, generate Prisma client, migrate DB, and build
cd "${APP_DIR}"
mkdir -p "${APP_DIR}/storage/resumes"

echo "==> Installing npm dependencies..."
npm ci

echo "==> Generating Prisma client & running migrations..."
npx prisma generate
npx prisma migrate deploy

echo "==> Building Next.js production bundle..."
npm run build

# 4. Start or restart PM2 process on port 5030
echo "==> Starting/restarting PM2 process (${APP_NAME}) on port ${APP_PORT}..."
if pm2 describe "${APP_NAME}" >/dev/null 2>&1; then
  pm2 delete "${APP_NAME}"
fi
PORT="${APP_PORT}" pm2 start npm --name "${APP_NAME}" -- start -- -p "${APP_PORT}"
pm2 save

# 5. Configure Nginx (preserve existing SSL config if Certbot already ran)
if [ ! -f "${NGINX_CONF}" ] || ! grep -q "ssl_certificate" "${NGINX_CONF}"; then
  echo "==> Writing Nginx reverse proxy config for port ${APP_PORT}..."
  $SUDO tee "${NGINX_CONF}" >/dev/null <<EOF
server {
    listen 80;
    server_name ${REDIRECT_DOMAINS};
    return 301 https://${PRIMARY_DOMAIN}\$request_uri;
}

server {
    listen 80;
    server_name ${PRIMARY_DOMAIN};

    client_max_body_size 15M;

    location / {
        proxy_pass http://127.0.0.1:${APP_PORT};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

  $SUDO ln -sf "${NGINX_CONF}" "${NGINX_LINK}"
  $SUDO rm -f /etc/nginx/sites-enabled/default
  $SUDO nginx -t
  $SUDO systemctl enable nginx
  $SUDO systemctl reload nginx
else
  echo "==> Existing Nginx SSL config detected, skipping overwrite."
  $SUDO nginx -t && $SUDO systemctl reload nginx
fi

# 6. Issue SSL certificate if not already present
if ! grep -q "ssl_certificate" "${NGINX_CONF}"; then
  echo "==> Attempting SSL setup with Certbot..."
  if $SUDO certbot --nginx \
    -d "${PRIMARY_DOMAIN}" \
    -d "www.${PRIMARY_DOMAIN}" \
    -d "atriowings.com" \
    -d "www.atriowings.com" \
    --non-interactive --agree-tos -m "${ADMIN_EMAIL}" --redirect; then
    echo "==> SSL certificates issued successfully!"
  else
    echo "WARNING: Certbot could not issue SSL yet (DNS may still be propagating)."
    echo "Once DNS points to this VPS, run:"
    echo "  sudo certbot --nginx -d ${PRIMARY_DOMAIN} -d www.${PRIMARY_DOMAIN} -d atriowings.com -d www.atriowings.com"
  fi
fi

echo ""
echo "=================================================================="
echo " Deployment complete!"
echo " App running on: http://127.0.0.1:${APP_PORT} (PM2: ${APP_NAME})"
echo " Primary URL:    https://${PRIMARY_DOMAIN}"
echo " Redirects:      ${REDIRECT_DOMAINS} -> https://${PRIMARY_DOMAIN}"
echo "=================================================================="
pm2 status "${APP_NAME}"

