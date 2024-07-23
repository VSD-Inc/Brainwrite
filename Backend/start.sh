#!/bin/sh

DOMAIN="www.brainwrite.io"
EMAIL="vesidious@example.com" # Replace with your email

# Request a certificate if it does not exist
if [ ! -d "/etc/letsencrypt/live/$DOMAIN" ]; then
    certbot certonly --standalone -d $DOMAIN --email $EMAIL --agree-tos --non-interactive
fi

# Add a cron job for certificate renewal
(crontab -l ; echo "0 0 * * 0 certbot renew --quiet") | crontab -

# Start the cron daemon
crond

# Start the application
npm run start
