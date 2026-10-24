# Portfolio: oddiy statik sayt, Caddy ko'rsatadi (SSL'ni Cloudflare beradi)
FROM caddy:2.10
COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html styles.css fonts.css script.js data.js favicon.svg robots.txt sitemap.xml /srv/
COPY assets/ /srv/assets/
