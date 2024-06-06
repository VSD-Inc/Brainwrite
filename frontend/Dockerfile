from node:alpine3.18 as build

WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
#EXPOSE 3000
RUN npm run build

CMD ["npm","run","start"]

FROM nginx:1.27-alpine
WORKDIR /usr/share/nginx/html
RUN rm -rf  *
COPY --from=build /app/build .
EXPOSE 80
ENTRYPOINT [ "nginx","-g", "daemon off;" ]


