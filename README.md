# Sanjarbek Rahmatov — Full-stack Developer

Personal portfolio website: https://sanjarbekr.uz

The website presents my profile, selected projects, skills and downloadable CVs in Uzbek, Russian and English.

## Features
- Uzbek, Russian and English content.
- Light and dark themes.
- Responsive project cards with image galleries.
- CV downloads in three languages.
- Contact form connected to a Telegram notification service.
- SEO metadata, sitemap, robots.txt and structured data.
- Locally hosted fonts and optimized image assets.

## Tech Stack
HTML5, CSS3, Vanilla JavaScript, Python standard library, Docker, Caddy and Cloudflare Tunnel.

## Project Structure
- index.html, styles.css, script.js — website interface
- data.js — multilingual text and project data
- assets/cv/ — CV PDFs
- assets/fonts/ — local fonts
- assets/p/ — project covers and galleries
- xabar/ — Telegram contact-message service
- tools/ — CV and Open Graph asset generation

## Local Development
```bash
python3 -m http.server 8080
```
Open http://localhost:8080 in your browser.

The contact service is a separate component. Configure its environment variables as described in xabar/server.py before running it.

## Updating Content
- Website text and project data: data.js
- Project images: assets/p/
- CV generation: tools/build_cv.py
- CV output: assets/cv/

Rebuild CV PDFs:
```bash
python3 tools/build_cv.py
```

## Deployment
The repository includes Docker and Caddy configuration. Configure your own domain, TLS and environment variables before deployment. Never commit Telegram bot tokens or other secrets.

## Links
- Website: https://sanjarbekr.uz
- GitHub: https://github.com/RakhmatovSanjarbek
