# #!/bin/sh

# # Ensure required directories exist and have correct permissions
# mkdir -p /usr/share/nginx/html/.well-known/acme-challenge/
# chmod -R 755 /usr/share/nginx/html/.well-known

# # Function to download Certbot's default SSL configurations
# download_ssl_options() {
#   echo "Creating Certbot SSL options."
#   mkdir -p /etc/letsencrypt  # Ensure the directory exists
#   chmod 755 /etc/letsencrypt  # Set correct permissions

#   for i in 1 2 3; do
#     curl -f -o /etc/letsencrypt/options-ssl-nginx.conf https://raw.githubusercontent.com/certbot/certbot/master/certbot-nginx/certbot_nginx/_internal/tls_configs/options-ssl-nginx.conf && break || sleep 5
#   done

#   if [ $? -ne 0 ]; then
#     echo "Failed to download options-ssl-nginx.conf after 3 attempts. Exiting."
#     exit 1
#   fi

#   for i in 1 2 3; do
#     curl -f -o /etc/letsencrypt/ssl-dhparams.pem https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/ssl-dhparams.pem && break || sleep 5
#   done

#   if [ $? -ne 0 ]; then
#     echo "Failed to download ssl-dhparams.pem after 3 attempts. Exiting."
#     exit 1
#   fi
# }

# # Ensure required directories exist and have correct permissions
# mkdir -p /etc/letsencrypt/live/brainwrite.io
# chmod 755 /etc/letsencrypt/live
# chmod 755 /etc/letsencrypt/live/brainwrite.io

# # Download Certbot's default SSL configurations if they do not exist
# if [ ! -f /etc/letsencrypt/options-ssl-nginx.conf ]; then
#   download_ssl_options
# fi

# if [ ! -f /etc/letsencrypt/ssl-dhparams.pem ]; then
#   download_ssl_options
# fi

# # Verify the contents of the downloaded files
# if ! grep -q "ssl_protocols" /etc/letsencrypt/options-ssl-nginx.conf; then
#   echo "options-ssl-nginx.conf file is invalid. Exiting."
#   exit 1
# fi

# if ! grep -q "BEGIN DH PARAMETERS" /etc/letsencrypt/ssl-dhparams.pem; then
#   echo "ssl-dhparams.pem file is invalid. Exiting."
#   exit 1
# fi

# # Function to check if certificate is about to expire (within 30 days)
# is_cert_expiring_soon() {
#   CERT_FILE=$1
#   if [ -f "$CERT_FILE" ]; then
#     EXPIRY_DATE=$(openssl x509 -enddate -noout -in "$CERT_FILE" | cut -d= -f2)
#     EXPIRY_TIMESTAMP=$(date -d "$EXPIRY_DATE" +%s)
#     CURRENT_TIMESTAMP=$(date +%s)
#     SECONDS_IN_30_DAYS=$((30 * 24 * 60 * 60))

#     if [ $((EXPIRY_TIMESTAMP - CURRENT_TIMESTAMP)) -le $SECONDS_IN_30_DAYS ]; then
#       return 0 # Certificate is expiring soon
#     else
#       return 1 # Certificate is not expiring soon
#     fi
#   else
#     return 1 # Certificate file does not exist
#   fi
# }

# CERT_DIR="/etc/letsencrypt/live/brainwrite.io"
# FULLCHAIN="$CERT_DIR/fullchain.pem"
# PRIVKEY="$CERT_DIR/privkey.pem"

# # Debugging information
# echo "Checking existence of certificates in $CERT_DIR"
# ls -l $CERT_DIR
# echo "Checking permissions of $CERT_DIR"
# ls -ld $CERT_DIR

# # Check if certificates already exist and are not expiring soon
# if [ -f "$FULLCHAIN" ] && [ -f "$PRIVKEY" ] && ! is_cert_expiring_soon "$FULLCHAIN"; then
#   echo "Existing certificates found and are valid."
# else
#   echo "No valid existing certificates found. Attempting to issue new certificates."

#   # Temporary Nginx configuration for Certbot challenge
#   cat <<EOF > /etc/nginx/nginx.conf
# events {
#   worker_connections 1024;
# }
# http {
#   server {
#     listen 80;
#     server_name brainwrite.io www.brainwrite.io;

#     location /.well-known/acme-challenge/ {
#       root /usr/share/nginx/html;
#       try_files \$uri =404;
#     }

#     location / {
#       return 301 https://\$host\$request_uri;
#     }
#   }
# }
# EOF

#   # Start Nginx to serve the challenge files
#   echo "Starting temporary Nginx configuration for Certbot challenge..."
#   nginx

#   # Check if Nginx started successfully
#   if ! pgrep nginx > /dev/null; then
#     echo "Nginx failed to start. Exiting."
#     exit 1
#   fi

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

# # Start Nginx with the new configuration
# echo "Starting Nginx with new configuration..."
# nginx

# # Start cron job for certificate renewal
# crond -l 2 -b

# # Keep the container running
# tail -f /dev/null
#!/bin/sh

# Start Nginx
nginx -g 'daemon off;'
