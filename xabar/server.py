"""Portfolio formasidan kelgan xabarlarni Telegram'ga yuboradigan kichik servis.

Faqat Python standart kutubxonasi — qo'shimcha paket kerak emas.

Sozlash (.env):
  TG_BOT_TOKEN=123456:ABC...   — @BotFather bergan token
  LINK_CODE=...                — botni o'z Telegramingizga ulash uchun maxfiy so'z

Ulash: https://t.me/<bot_nomi>?start=<LINK_CODE> havolasini ochib «Start» bosing.
Shundan keyin saytdan yozilgan har bir xabar o'sha Telegram'ga keladi.
"""
import html
import json
import os
import pathlib
import secrets
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict, deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

TOKEN = os.environ.get("TG_BOT_TOKEN", "").strip()
LINK_CODE = os.environ.get("LINK_CODE", "").strip() or secrets.token_urlsafe(12)
DATA = pathlib.Path(os.environ.get("DATA_DIR", "/data"))
DATA.mkdir(parents=True, exist_ok=True)
CHAT_FILE = DATA / "chat_id"
LIMIT, WINDOW = 5, 3600  # bitta manzildan soatiga 5 ta xabar
hits = defaultdict(deque)
lock = threading.Lock()


def log(*a):
    print(time.strftime("%Y-%m-%d %H:%M:%S"), *a, flush=True)


def tg(method, **params):
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{TOKEN}/{method}",
        data=json.dumps(params).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=params.get("timeout", 0) + 15) as r:
        return json.loads(r.read())


def owner_chat():
    try:
        return int(CHAT_FILE.read_text().strip())
    except (OSError, ValueError):
        return None


def poll():
    """Bot bilan suhbat: /start <LINK_CODE> yozgan odam xabarlarni oladi."""
    offset = 0
    while True:
        try:
            res = tg("getUpdates", offset=offset, timeout=50, allowed_updates=["message"])
            for u in res.get("result", []):
                offset = u["update_id"] + 1
                m = u.get("message") or {}
                chat, text = m.get("chat", {}).get("id"), (m.get("text") or "").strip()
                if not chat:
                    continue
                if text == f"/start {LINK_CODE}":
                    CHAT_FILE.write_text(str(chat))
                    tg("sendMessage", chat_id=chat, text="✅ Tayyor! Saytdagi formadan yozilgan xabarlar shu yerga keladi.")
                    log("Telegram ulandi:", chat)
                elif chat != owner_chat():
                    tg("sendMessage", chat_id=chat, text="Bu bot faqat sanjarbekr.uz saytidagi xabarlar uchun. Menga yozish: @rakhmatov_s_1")
        except Exception as e:  # tarmoq uzilsa — biroz kutib davom etadi
            log("polling xatosi:", e)
            time.sleep(5)


def allowed(ip):
    now = time.time()
    with lock:
        q = hits[ip]
        while q and now - q[0] > WINDOW:
            q.popleft()
        if len(q) >= LIMIT:
            return False
        q.append(now)
        return True


class Handler(BaseHTTPRequestHandler):
    server_version = "xabar"

    def reply(self, code, body):
        data = json.dumps(body, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path.rstrip("/") == "/api/xabar/holat":
            return self.reply(200, {"ok": True, "bot": bool(TOKEN), "ulangan": owner_chat() is not None})
        self.reply(404, {"ok": False})

    def do_POST(self):
        if self.path.rstrip("/") != "/api/xabar":
            return self.reply(404, {"ok": False})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n > 16_000:
                return self.reply(413, {"ok": False})
            d = json.loads(self.rfile.read(n) or b"{}")
        except (ValueError, json.JSONDecodeError):
            return self.reply(400, {"ok": False})

        name = str(d.get("name", "")).strip()[:80]
        contact = str(d.get("contact", "")).strip()[:80]
        message = str(d.get("message", "")).strip()[:2000]
        lang = str(d.get("lang", ""))[:2]
        if d.get("website"):  # botlar uchun tuzoq maydon
            return self.reply(200, {"ok": True})
        if not (name and contact and message):
            return self.reply(400, {"ok": False, "error": "fields"})
        ip = self.headers.get("CF-Connecting-IP") or self.headers.get("X-Forwarded-For", "").split(",")[0].strip() or self.client_address[0]
        if not allowed(ip):
            return self.reply(429, {"ok": False, "error": "limit"})
        chat = owner_chat()
        if not (TOKEN and chat):
            log("Xabar yuborilmadi: bot sozlanmagan yoki Telegram ulanmagan")
            return self.reply(503, {"ok": False, "error": "not_configured"})

        e = html.escape
        text = (
            "📩 <b>Saytdan yangi xabar</b>\n\n"
            f"👤 <b>{e(name)}</b>\n"
            f"📞 {e(contact)}\n"
            f"🌐 {e(lang.upper() or '—')}\n\n"
            f"{e(message)}"
        )
        try:
            tg("sendMessage", chat_id=chat, text=text, parse_mode="HTML", disable_web_page_preview=True)
        except (urllib.error.URLError, OSError) as err:
            log("Telegram xatosi:", err)
            return self.reply(502, {"ok": False})
        log("Xabar yuborildi:", name)
        self.reply(200, {"ok": True})

    def log_message(self, *a):  # har bir so'rovni yozmaslik
        pass


if __name__ == "__main__":
    if TOKEN:
        try:
            me = tg("getMe")["result"]["username"]
            log(f"Bot: @{me}. Ulash havolasi: https://t.me/{me}?start={LINK_CODE}")
        except Exception as e:
            log("Token noto'g'ri yoki Telegram'ga ulanib bo'lmadi:", e)
        threading.Thread(target=poll, daemon=True).start()
    else:
        log("TG_BOT_TOKEN berilmagan — xabarlar qabul qilinmaydi")
    log("Telegram ulangan:", owner_chat() is not None)
    ThreadingHTTPServer(("0.0.0.0", 8080), Handler).serve_forever()
