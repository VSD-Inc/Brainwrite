# Build Stage
FROM node:alpine3.18 as build

WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
ARG REACT_APP_SERVER_BASE_URL
ENV REACT_APP_SERVER_BASE_URL=${REACT_APP_SERVER_BASE_URL}

ARG REACT_APP_GOOGLE_CLIENT_ID
ENV REACT_APP_GOOGLE_CLIENT_ID=${REACT_APP_GOOGLE_CLIENT_ID}

RUN npm run build

# Production Stage
FROM nginx:1.27-alpine

WORKDIR /usr/share/nginx/html
RUN rm -rf *
COPY --from=build /app/build .

# Ensure correct permissions
RUN chmod -R 755 /usr/share/nginx/html
RUN chmod -R 644 /usr/share/nginx/html/static/css
RUN chown -R nginx:nginx /usr/share/nginx/html
RUN chown -R nginx:nginx /usr/share/nginx/html/static
RUN chmod -R 755 /usr/share/nginx/html/static


# RUN chmod -R 755 /usr/share/nginx/html
# RUN chmod ugo+rwx /usr/share/nginx/html
# RUN find /usr/share/nginx/html/static/css -type f -exec chmod 644 {} \;
# RUN chmod ugo+rwx /usr/share/nginx/html/static/css


# Copy SSL configuration and scripts
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]
