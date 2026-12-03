# Serves the static Round 1 prototype with nginx. No backend, database or AI code.
FROM nginx:1.28-alpine

# Render sets PORT when the container starts. 10000 is its default and is used for local runs.
ENV PORT=10000

# The nginx image fills ${PORT} into this template at start-up.
COPY deploy/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html styles.css app.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 10000
