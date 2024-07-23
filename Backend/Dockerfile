# FROM node:alpine3.18

# WORKDIR /app
# COPY package.json ./
# RUN npm install
# COPY . .

# ARG DB_USERNAME
# ARG DB_PASSWORD
# ARG DB_CLUSTER
# ARG DB_NAME

# ENV DB_USERNAME=${DB_USERNAME}
# ENV DB_PASSWORD=${DB_PASSWORD}
# ENV DB_CLUSTER=${DB_CLUSTER}
# ENV DB_NAME=${DB_NAME}

# EXPOSE 4000
# CMD ["npm", "run", "start"]

FROM node:alpine3.18

# Install Certbot and Cron
RUN apk add --no-cache certbot certbot-nginx cronie

WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .

COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

ARG DB_USERNAME
ARG DB_PASSWORD
ARG DB_CLUSTER
ARG DB_NAME

ENV DB_USERNAME=${DB_USERNAME}
ENV DB_PASSWORD=${DB_PASSWORD}
ENV DB_CLUSTER=${DB_CLUSTER}
ENV DB_NAME=${DB_NAME}

EXPOSE 4000

CMD ["/app/start.sh"]
