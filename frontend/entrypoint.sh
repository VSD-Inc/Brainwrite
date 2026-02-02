# #!/bin/sh

#   # Start Nginx to serve the challenge files
#   echo "Starting temporary Nginx configuration for Certbot challenge..."
#   nginx

#   # Check if Nginx started successfully
#   if ! pgrep nginx > /dev/null; then
#     echo "Nginx failed to start. Exiting."
#     exit 1
#   fi
#empty commit
#   # Obtain initial certificates using Certbot (using staging for testing)
#   echo "Requesting certificates from Let's Encrypt (staging)..."
#   certbot certonly --webroot -w /usr/share/nginx/html -d brainwrite.io -d www.brainwrite.io --non-interactive --agree-tos -m vesidious@gmail.com --staging

#   # Check if certificate files are created
#   if [ ! -f "$FULLCHAIN" ] || [ ! -f "$PRIVKEY" ]; then
#     echo "Certbot did not generate certificates correctly. Exiting."
#     echo "Certbot log:"
#     cat /var/log/letsencrypt/letsencrypt.log
#     exit 1
#   fi

#   # Stop the temporary Nginx
#   echo "Stopping temporary Nginx..."
#   nginx -s stop
# fi

# # Update Nginx configuration for SSL
# cat <<EOF > /etc/nginx/nginx.conf
# worker_processes 1;

# events {
#     worker_connections 1024;
# }

# http {
#     include /etc/nginx/mime.types;  # Ensure this line is included
#     default_type application/octet-stream;

#     server {
#         listen 80;
#         server_name brainwrite.io www.brainwrite.io;

#         location /.well-known/acme-challenge/ {
#             root /usr/share/nginx/html;
#             try_files \$uri =404;
#         }

#         location / {
#             return 301 https://www.brainwrite.io\$request_uri;
#         }
#     }

#     server {
#         listen 443 ssl;
#         server_name www.brainwrite.io;

#         ssl_certificate /etc/letsencrypt/live/brainwrite.io/fullchain.pem;
#         ssl_certificate_key /etc/letsencrypt/live/brainwrite.io/privkey.pem;

#         root /usr/share/nginx/html;
#         index index.html;

#         location / {
#             try_files \$uri \$uri/ /index.html;
#         }

#         location /api/ {
#             proxy_pass http://localhost:4000;
#             proxy_http_version 1.1;
#             proxy_set_header Upgrade \$http_upgrade;
#             proxy_set_header Connection 'upgrade';
#             proxy_set_header Host \$host;
#             proxy_cache_bypass \$http_upgrade;
#         }

#         error_page 404 /index.html;
#         location = /index.html {
#             internal;
#         }
#     }

#     server {
#         listen 443 ssl;
#         server_name brainwrite.io;

#         ssl_certificate /etc/letsencrypt/live/brainwrite.io/fullchain.pem;
#         ssl_certificate_key /etc/letsencrypt/live/brainwrite.io/privkey.pem;
#         include /etc/letsencrypt/options-ssl-nginx.conf;
#         ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

#         location / {
#             return 301 https://www.brainwrite.io\$request_uri;
#         }
#     }
# }
# EOF

# # Verify Nginx configuration
# nginx -t || exit 1

# Start Nginx with the new configuration
echo "Starting Nginx with new configuration..."
nginx

# Start cron job for certificate renewal
chmod +x entrypoint.sh

# Keep the container running
tail -f /dev/null
!/bin/sh

# nginx -g 'daemon off;'
