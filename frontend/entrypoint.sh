#!/bin/sh

# Function to download Certbot's default SSL configurations
download_ssl_options() {
  echo "Creating Certbot SSL options."
  for i in 1 2 3; do
    curl -f -o /etc/letsencrypt/options-ssl-nginx.conf https://raw.githubusercontent.com/certbot/certbot/master/certbot-nginx/certbot_nginx/_internal/tls_configs/options-ssl-nginx.conf && break || sleep 5
  done

  if [ $? -ne 0 ]; then
    echo "Failed to download options-ssl-nginx.conf after 3 attempts. Exiting."
    exit 1
  fi

  for i in 1 2 3; do
    curl -f -o /etc/letsencrypt/ssl-dhparams.pem https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/ssl-dhparams.pem && break || sleep 5
  done

  if [ $? -ne 0 ]; then
    echo "Failed to download ssl-dhparams.pem after 3 attempts. Exiting."
    exit 1
  fi
}

# Download Certbot's default SSL configurations if they do not exist
if [ ! -f /etc/letsencrypt/options-ssl-nginx.conf ]; then
  download_ssl_options
fi

if [ ! -f /etc/letsencrypt/ssl-dhparams.pem ]; then
  download_ssl_options
fi

# Verify the contents of the downloaded files
if ! grep -q "ssl_protocols" /etc/letsencrypt/options-ssl-nginx.conf; then
  echo "options-ssl-nginx.conf file is invalid. Exiting."
  exit 1
fi

if ! grep -q "BEGIN DH PARAMETERS" /etc/letsencrypt/ssl-dhparams.pem; then
  echo "ssl-dhparams.pem file is invalid. Exiting."
  exit 1
fi

# Obtain initial certificates using Certbot
certbot certonly --nginx -d brainwrite.io -d www.brainwrite.io --non-interactive --agree-tos -m your-email@example.com

# Check if certificate files are created
if [ ! -f /etc/letsencrypt/live/brainwrite.io/fullchain.pem ] || [ ! -f /etc/letsencrypt/live/brainwrite.io/privkey.pem ]; then
  echo "Certbot did not generate certificates correctly. Exiting."
  exit 1
fi

# Verify Nginx configuration
nginx -t || exit 1

# Start cron job for certificate renewal
crond -l 2 -b

# Start nginx
nginx -g "daemon off;"
