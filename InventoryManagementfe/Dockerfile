# syntax=docker/dockerfile:1

FROM node:24.15.0-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN npm run build -- --configuration production --output-path=/app/dist \
    && mkdir -p /app/site \
    && if [ -d /app/dist/browser ]; then \
         cp -a /app/dist/browser/. /app/site/; \
       else \
         cp -a /app/dist/. /app/site/; \
       fi

FROM nginx:1.27-alpine

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/site/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]