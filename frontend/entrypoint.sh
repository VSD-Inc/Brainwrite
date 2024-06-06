#!/bin/sh

# Obtain initial certificates using Certbot
certbot certonly --nginx -d your-domain.com -d www.your-domain.com --non-interactive --agree-tos -m your-email@example.com

# Check and download Certbot's default SSL configurations
if [ -f /etc/letsencrypt/options-ssl-nginx.conf ]; then
  echo "Certbot SSL options already exist."
else
  echo "Creating Certbot SSL options."
  curl -o /etc/letsencrypt/options-ssl-nginx.conf https://raw.githubusercontent.com/certbot/certbot/master/certbot-nginx/certbot_nginx/nginx-options-ssl.conf || exit 1
  curl -o /etc/letsencrypt/ssl-dhparams.pem https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/ssl-dhparams.pem || exit 1
fi

# Verify Nginx configuration
nginx -t || exit 1

# Start cron job for certificate renewal
crond -l 2 -b

# Start nginx
nginx -g "daemon off;"
