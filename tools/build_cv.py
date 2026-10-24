"""CV (3 tilda) va havola rasmini (og.jpg) data.js asosida qayta yasaydi.

Kerak bo'ladi:  pip install playwright && playwright install chromium
Ishga tushirish (portfolio papkasida):  python3 tools/build_cv.py
"""
import os
import pathlib

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "cv"
OUT.mkdir(parents=True, exist_ok=True)

proxy = os.environ.get("HTTPS_PROXY")
with sync_playwright() as p:
    b = p.chromium.launch(proxy={"server": proxy} if proxy else None)
    page = b.new_page()
    for lang in ("uz", "ru", "en"):
        page.goto((ROOT / "tools" / "cv.html").as_uri() + f"?lang={lang}")
        page.wait_for_load_state("networkidle")
        page.evaluate("document.fonts.ready")
        dest = OUT / f"Sanjarbek-Rahmatov-CV-{lang}.pdf"
        page.pdf(path=str(dest), format="A4", print_background=True, prefer_css_page_size=True)
        print("CV:", dest.relative_to(ROOT))

    og = b.new_page(viewport={"width": 1200, "height": 630})
    og.goto((ROOT / "tools" / "og.html").as_uri())
    og.wait_for_load_state("networkidle")
    og.evaluate("document.fonts.ready")
    og.screenshot(path=str(ROOT / "assets" / "og.jpg"), type="jpeg", quality=88)
    print("Havola rasmi: assets/og.jpg")
    b.close()
