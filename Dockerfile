# 1) Build Angular
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build -- --configuration production

# 2) Servir con Nginx
FROM nginx:alpine

COPY --from=build /app/dist/ludomania/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 👇 CLAVE: Angular dejó index.csr.html, lo dejamos como index.html
RUN if [ -f /usr/share/nginx/html/index.csr.html ]; then \
      rm -f /usr/share/nginx/html/index.html && \
      mv /usr/share/nginx/html/index.csr.html /usr/share/nginx/html/index.html ; \
    fi

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
