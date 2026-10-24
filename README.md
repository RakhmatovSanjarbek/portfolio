# Sanjarbek Rahmatov — portfolio (sanjarbekr.uz)

Oddiy statik sayt: `index.html`, `styles.css`, `script.js` + formadagi xabarlarni Telegram'ga yuboradigan kichik servis (`xabar/`).

- **Barcha matnlar `data.js` faylida**, uch tilda (`uz` — yangi alifboda, `ru`, `en`).
- Tun/kun rejimi va til tugmasi tepada; tanlov brauzerda eslab qolinadi. Til havolada ham bor: `?lang=ru`, `?lang=en`.
- Loyiha rasmlari: `assets/p/` (muqova + galereya). Yangi rasm qo'shsangiz `data.js` dagi `rasmlar` ro'yxatiga yozing.
- CV: `assets/cv/` (3 tilda PDF). Ma'lumot o'zgarsa qayta yasash: `python3 tools/build_cv.py` (Playwright kerak).

## Birinchi marta serverga chiqarish

1. GitHub'da **private** `portfolio` repo oching va Mac'dan yuklang:
   ```bash
   cd ~/Desktop/portfolio
   git init -b main && git add -A && git commit -m "Portfolio"
   git remote add origin git@github.com:RakhmatovSanjarbek/portfolio.git
   git push -u origin main
   ```
2. Telegram'da **@BotFather** → `/newbot` → token oling (masalan, `sanjarbekr_sayt_bot`).
3. Serverda:
   ```bash
   cd /opt && git clone <repo manzili> portfolio && cd portfolio
   cp .env.example .env && nano .env      # TG_BOT_TOKEN va LINK_CODE yozing
   docker compose up -d --build
   docker compose logs xabar | grep havola  # ulash havolasi chiqadi
   ```
   Havolani telefonda ochib **Start** bosing — «Tayyor!» xabari keladi.
4. `cloudflared/config.yml` da `sanjarbekr.uz` ni `http://portfolio:80` ga yo'naltiring va tunnelni qayta ishga tushiring.

## Yangilash
```bash
git add -A && git commit -m "Portfolio yangilandi" && git push
ssh root@65.21.144.218 "cd /opt/portfolio && git pull && docker compose up -d --build"
```

## Google'da chiqishi uchun
1. https://search.google.com/search-console → **Domain** → `sanjarbekr.uz` → bergan TXT yozuvni Cloudflare DNS'ga qo'shing → Verify.
2. **Sitemaps** bo'limiga `https://sanjarbekr.uz/sitemap.xml` yozing.
3. **URL Inspection** → `https://sanjarbekr.uz/` → «Request indexing».
4. Instagram bio'ga `sanjarbekr.uz` havolasini qo'ying.
