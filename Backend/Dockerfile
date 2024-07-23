FROM node:alpine3.18

WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .

ARG DB_USERNAME
ARG DB_PASSWORD
ARG DB_CLUSTER
ARG DB_NAME

ENV DB_USERNAME=${DB_USERNAME}
ENV DB_PASSWORD=${DB_PASSWORD}
ENV DB_CLUSTER=${DB_CLUSTER}
ENV DB_NAME=${DB_NAME}
ENV TOKEN_KEY=${TOKEN_KEY}
ENV TOKEN_KEY=${TOKEN_KEY}
ENV SSL_KEY_PATH=${SSL_KEY_PATH}
ENV SSL_CERT_PATH=${SSL_CERT_PATH}



# Copy SSL certificates
# COPY /etc/letsencrypt/live/www.brainwrite.io/privkey.pem /etc/ssl/certs/privkey.pem
# COPY /etc/letsencrypt/live/www.brainwrite.io/fullchain.pem /etc/ssl/certs/fullchain.pem

EXPOSE 4000
CMD ["npm", "run", "start"]
