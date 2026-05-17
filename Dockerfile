FROM nginx
COPY nginx.conf /etc/nginx/nginx.conf
COPY dist/products /usr/share/nginx/html/products
RUN mkdir -p /etc/nginx/logs
EXPOSE 80
EXPOSE 443
