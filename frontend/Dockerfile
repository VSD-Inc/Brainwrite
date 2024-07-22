# Build Stage
FROM node:alpine3.18 as build

WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
ARG REACT_APP_SERVER_BASE_URL
ENV REACT_APP_SERVER_BASE_URL=${REACT_APP_SERVER_BASE_URL}
RUN npm run build

# Production Stage
FROM nginx:1.27-alpine

WORKDIR /usr/share/nginx/html
RUN rm -rf *
COPY --from=build /app/build .

# Copy SSL configuration and scripts
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /path/to/your/letsencrypt /etc/letsencrypt

EXPOSE 80
EXPOSE 443
