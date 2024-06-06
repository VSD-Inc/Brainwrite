#!/bin/sh

# Obtain initial certificates using Certbot
certbot certonly --nginx -d your-domain.com -d www.your-domain.com --non-interactive --agree-tos -m your-email@example.com

# Check and download Certbot's default SSL configurations
if [ ! -f /etc/letsencrypt/options-ssl-nginx.conf ]; then
  echo "Creating Certbot SSL options."
  curl -o /etc/letsencrypt/options-ssl-nginx.conf https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/nginx-options-ssl.conf
fi

if [ ! -f /etc/letsencrypt/ssl-dhparams.pem ]; then
  echo "Creating Certbot SSL DH params."
  curl -o /etc/letsencrypt/ssl-dhparams.pem https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/ssl-dhparams.pem
fi

# Verify downloaded files
if grep -q "BEGIN CERTIFICATE" /etc/letsencrypt/options-ssl-nginx.conf && grep -q "END CERTIFICATE" /etc/letsencrypt/options-ssl-nginx.conf; then
  echo "options-ssl-nginx.conf file is valid."
else
  echo "options-ssl-nginx.conf file is invalid. Exiting."
  exit 1
fi

if grep -q "-----BEGIN DH PARAMETERS-----" /etc/letsencrypt/ssl-dhparams.pem && grep -q "-----END DH PARAMETERS-----" /etc/letsencrypt/ssl-dhparams.pem; then
  echo "ssl-dhparams.pem file is valid."
else
  echo "ssl-dhparams.pem file is invalid. Exiting."
  exit 1
fi

# Verify Nginx configuration
nginx -t || exit 1

# Start cron job for certificate renewal
crond -l 2 -b

# Start nginx
nginx -g "daemon off;"
