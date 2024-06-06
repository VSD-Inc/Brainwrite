#!/bin/sh

# Run certbot to get initial certificates
certbot certonly --nginx -d your-domain.com -d www.your-domain.com --non-interactive --agree-tos -m your-email@example.com

# Start cron job for certificate renewal
crond -l 2 -b

# Start nginx
nginx -g "daemon off;"
