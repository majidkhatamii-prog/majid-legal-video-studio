#!/usr/bin/env python3
# Local-only bridge between the Legal Video Studio (GitHub Pages) and Ollama.
# Sedabot is optional and is only needed for local neural Persian TTS.
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import subprocess
import sys
import tempfile
import re
import urllib.request
import urllib.error

ROOT = Path(__file__).resolve().parent
CLI = ROOT / "cli.py"
PORT = 8765
ALLOWED_ORIGINS = {
    "https://majidkhatamii-prog.github.io",
    "http://127.0.0.1:8765",
    "http://localhost:8765",
}
VOICE_RE = re.compile(r"^fa_IR-[a-z0-9_]+-medium$")
OPENAI_ENDPOINT = "https://api.openai.com/v1/chat/completions"
OLLAMA_ENDPOINT = "http://127.0.0.1:11434/api/chat"
# Local Ollama traffic must bypass any system/VPN HTTP proxy.
LOCAL_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))

def make_script_prompt(topic, duration, legal_source):
    word_targets = {30: "55 تا 70", 45: "80 تا 95", 60: "105 تا 125", 75: "130 تا 150", 90: "155 تا 175"}
    target = word_targets.get(duration, "105 تا 125")
    return """تو نویسنده حرفه‌ای سناریوهای ویدئوی حقوقی فارسی هستی. باید متن گویندگی واقعی، جذاب و منسجم بسازی؛ نه توضیح درباره موضوع و نه توضیح درباره نمودار.
فقط یک JSON معتبر برگردان و دقیقاً 3 صحنه بساز:
{"title":"عنوان جذاب","scenes":[{"narration":"متن گویندگی صحنه اول","visual_type":"flow","visual_title":"عنوان تصویر","visual_points":["نکته اول","نکته دوم"]},{"narration":"متن گویندگی صحنه دوم","visual_type":"checklist","visual_title":"عنوان تصویر","visual_points":["نکته اول","نکته دوم"]},{"narration":"متن گویندگی صحنه سوم","visual_type":"icon","visual_title":"عنوان تصویر","visual_points":["نکته اول","نکته دوم"]}]}
قواعد ضروری:
- کل گویندگی متناسب با مدت ویدئو و حدود """ + target + """ کلمه فارسی باشد. متن 60 ثانیه باید واقعاً برای حدود یک دقیقه گویندگی کافی باشد.
- صحنه اول: با یک سؤال یا موقعیت ملموس و جذاب شروع کن؛ مخاطب را وارد ماجرا کن.
- صحنه دوم: مسئله حقوقی را مشخص و دقیق توضیح بده؛ رفتار، مسئولیت احتمالی و عوامل مؤثر را روشن کن.
- صحنه سوم: راهکار عملی و جمع‌بندی روشن ارائه بده؛ از شعار و دعوت تبلیغاتی کلیشه‌ای پرهیز کن.
- هر صحنه 2 تا 4 جمله کامل و روان داشته باشد و ادامه منطقی صحنه قبل باشد.
- سناریو باید مخصوص موضوع درخواستی باشد؛ از حرف‌های عمومی، تکرار عنوان، عبارت‌های مبهم، جمله‌های ناقص و متن ماشینی پرهیز کن.
- هرگز درباره نمودار، تصویر، محصول یا فرایند تولید حرف نزن. جمله‌هایی مانند «این نمودار نشان می‌دهد» ممنوع است.
- visual_title و visual_points فقط برچسب‌های تصویری کوتاه و مرتبط با همان صحنه‌اند؛ آن‌ها را در متن narration نیاور.
- visual_type فقط یکی از این موارد باشد: flow یا checklist یا comparison یا timeline یا icon.
- شماره ماده، مجازات، رأی یا مهلت قانونی را حدس نزن. اگر منبع کافی نیست، اصل موضوع را محتاطانه و بدون شماره‌سازی توضیح بده.
- مثال فرضی را پرونده واقعی معرفی نکن.
- فارسی معیار، طبیعی و مناسب گویندگی بنویس؛ واژه‌های نامأنوس و ترجمه تحت‌اللفظی ممنوع.
مدت ویدئو: """ + str(duration) + """ ثانیه.
موضوع دقیق: """ + topic + """
منبع حقوقی کاربر: """ + (legal_source or "ارائه نشده؛ شماره ماده و حکم قطعی نساز.")

def generate_script(body):
    provider = str(body.get("provider", ""))
    topic = str(body.get("topic", "")).strip()
    duration = int(body.get("duration", 60))
    legal_source = str(body.get("legal_source", "")).strip()
    model = str(body.get("model", "")).strip()
    if not topic or len(topic) > 500:
        raise ValueError("موضوع خالی یا بیش از حد طولانی است.")
    if duration not in (30, 45, 60, 75, 90):
        raise ValueError("مدت ویدئو معتبر نیست.")
    prompt = make_script_prompt(topic, duration, legal_source)
    messages = [{"role": "system", "content": prompt},
                {"role": "user", "content": "بر اساس دستورها، سناریو و طرح تصویری را تولید کن."}]
    if provider == "openai":
        api_key = str(body.get("api_key", "")).strip()
        if not api_key or len(api_key) > 500:
            raise ValueError("کلید API وارد نشده یا معتبر نیست.")
        payload = {"model": model or "gpt-4.1-mini", "messages": messages,
                   "response_format": {"type": "json_object"}, "max_completion_tokens": 3000}
        request = urllib.request.Request(OPENAI_ENDPOINT,
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={"Authorization": "Bearer " + api_key, "Content-Type": "application/json"},
            method="POST")
    elif provider == "ollama":
        payload = {"model": model or "qwen2.5:1.5b", "messages": messages,
                   "stream": False, "format": "json", "options": {"temperature": 0.25, "num_predict": 2600, "top_p": 0.85}}
        request = urllib.request.Request(OLLAMA_ENDPOINT,
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={"Content-Type": "application/json"}, method="POST")
    else:
        raise ValueError("موتور هوش مصنوعی انتخاب‌شده معتبر نیست.")
    try:
        with (LOCAL_OPENER.open(request, timeout=180) if provider == "ollama" else urllib.request.urlopen(request, timeout=180)) as response:
            result = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")[-1200:]
        raise RuntimeError("خطای سرویس هوش مصنوعی: " + detail)
    except urllib.error.URLError as exc:
        if provider == "ollama":
            raise RuntimeError("به Ollama وصل نشدیم. مطمئن شوید Ollama اجراست و مدل انتخابی نصب شده است.")
        raise RuntimeError("ارتباط با سرویس ChatGPT برقرار نشد: " + str(exc.reason))
    if provider == "openai":
        choices = result.get("choices") or []
        raw = choices[0].get("message", {}).get("content", "") if choices else ""
    else:
        raw = (result.get("message") or {}).get("content", "")
    if not raw:
        raise RuntimeError("مدل پاسخ متنی برنگرداند.")
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", raw)
        if not match:
            raise RuntimeError("پاسخ مدل JSON معتبر نبود.")
        data = json.loads(match.group(0))
    scenes = data.get("scenes")
    if not isinstance(scenes, list) or not 3 <= len(scenes) <= 9:
        raise RuntimeError("مدل تعداد صحنه معتبر تولید نکرد؛ دوباره تلاش کنید.")
    return data


def run_cli(args, timeout=180):
    return subprocess.run(
        [sys.executable, str(CLI), *args],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=timeout,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )

def installed_voices():
    if not CLI.exists():
        return []
    result = run_cli(["--list-voices"], timeout=45)
    if result.returncode != 0:
        raise RuntimeError((result.stderr or result.stdout or "Sedabot CLI failed")[-1200:])
    voices = []
    for line in result.stdout.splitlines():
        parts = line.strip().split("\t")
        if len(parts) >= 3 and parts[1].strip().lower() == "installed":
            voice_id = parts[0].strip()
            if VOICE_RE.fullmatch(voice_id):
                voices.append({"id": voice_id, "title": parts[2].strip()})
    return voices

class Handler(BaseHTTPRequestHandler):
    server_version = "MajidLegalStudioBridge/1.0"

    def log_message(self, fmt, *args):
        print("[Studio Bridge] " + (fmt % args))

    def cors(self):
        origin = self.headers.get("Origin", "")
        if origin in ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Access-Control-Max-Age", "600")
            if self.headers.get("Access-Control-Request-Private-Network") == "true":
                self.send_header("Access-Control-Allow-Private-Network", "true")

    def send_json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        origin = self.headers.get("Origin", "")
        if origin not in ALLOWED_ORIGINS:
            self.send_error(403, "Origin not allowed")
            return
        self.send_response(204)
        self.cors()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        if self.headers.get("Origin", "") not in ALLOWED_ORIGINS:
            self.send_error(403, "Open the studio from its official GitHub Pages address.")
            return
        if self.path == "/ai-health":
            try:
                req = urllib.request.Request("http://127.0.0.1:11434/api/tags", method="GET")
                with LOCAL_OPENER.open(req, timeout=4) as response:
                    models = json.loads(response.read().decode("utf-8")).get("models", [])
                self.send_json(200, {"ok": True, "ollama": True, "models": [m.get("name", "") for m in models]})
            except Exception as exc:
                self.send_json(200, {"ok": True, "ollama": False, "models": [], "message": str(exc)})
            return
        if self.path not in ("/health", "/voices"):
            self.send_error(404)
            return
        try:
            voices = installed_voices()
            if CLI.exists():
                self.send_json(200, {
                    "ok": True,
                    "app": "Sedabot",
                    "voices": voices,
                    "message": "اتصال به Sedabot برقرار است."
                })
            else:
                self.send_json(200, {
                    "ok": True,
                    "app": "Qwen Bridge",
                    "voices": [],
                    "message": "اتصال Qwen آماده است؛ برای گویندگی عصبی فارسی می‌توان Sedabot را جداگانه نصب کرد."
                })
        except Exception as exc:
            self.send_json(500, {"ok": False, "error": str(exc)})

    def do_POST(self):
        if self.headers.get("Origin", "") not in ALLOWED_ORIGINS:
            self.send_error(403, "Origin not allowed")
            return
        if self.path == "/generate-script":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length < 1 or length > 100000:
                    self.send_json(413, {"ok": False, "error": "درخواست خالی یا بیش از حد بزرگ است."})
                    return
                body = json.loads(self.rfile.read(length).decode("utf-8"))
                data = generate_script(body)
                self.send_json(200, {"ok": True, "data": data})
            except Exception as exc:
                self.send_json(400, {"ok": False, "error": str(exc)})
            return
        if self.path != "/synthesize":
            self.send_error(404)
            return
        if not CLI.exists():
            self.send_json(503, {"error": "اتصال Qwen فعال است، اما برای گویندگی خودکار باید موتور صدای فارسی Sedabot جداگانه نصب شود."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length < 1 or length > 1_000_000:
                self.send_json(413, {"error": "متن خالی یا بیش از حد طولانی است."})
                return
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            text = str(body.get("text", "")).strip()
            voice = str(body.get("voice", "fa_IR-gyro-medium")).strip()
            speed = float(body.get("speed", 1.2))
            if not text:
                self.send_json(400, {"error": "متن گویندگی خالی است."})
                return
            if len(text) > 50000:
                self.send_json(413, {"error": "متن بیش از ۵۰ هزار نویسه است."})
                return
            if not VOICE_RE.fullmatch(voice):
                self.send_json(400, {"error": "شناسه مدل صدا معتبر نیست."})
                return
            if not 0.65 <= speed <= 1.60:
                self.send_json(400, {"error": "سرعت باید بین ۰٫۶۵ تا ۱٫۶ باشد."})
                return
            available = {v["id"] for v in installed_voices()}
            if voice not in available:
                self.send_json(400, {"error": "این مدل صدا در پوشه Sedabot نصب نیست."})
                return
            with tempfile.TemporaryDirectory(prefix="majid-tts-") as temp:
                temp_dir = Path(temp)
                text_path = temp_dir / "script.txt"
                wav_path = temp_dir / "narration.wav"
                text_path.write_text(text, encoding="utf-8")
                result = run_cli([
                    "--voice", voice,
                    "--speed", str(speed),
                    "--text-file", str(text_path),
                    "--out", str(wav_path),
                    "--no-play",
                ], timeout=240)
                if result.returncode != 0 or not wav_path.exists():
                    detail = (result.stderr or result.stdout or "فایل صوتی ساخته نشد.")[-1600:]
                    self.send_json(500, {"error": detail})
                    return
                audio = wav_path.read_bytes()
            self.send_response(200)
            self.cors()
            self.send_header("Content-Type", "audio/wav")
            self.send_header("Content-Length", str(len(audio)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(audio)
        except subprocess.TimeoutExpired:
            self.send_json(504, {"error": "ساخت گویندگی بیش از زمان مجاز طول کشید."})
        except Exception as exc:
            self.send_json(500, {"error": str(exc)})

if __name__ == "__main__":
    print("پل محلی استودیوی ویدئو آماده است.")
    print("Qwen از طریق Ollama فعال می‌شود؛ موتور گویندگی Sedabot اختیاری است.")
    print("این پنجره را باز نگه دارید و سپس استودیو را در مرورگر باز کنید.")
    print("آدرس محلی: http://127.0.0.1:8765")
    try:
        ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
    except OSError as exc:
        print("پورت 8765 در دسترس نیست:", exc)
        input("برای خروج یک کلید بزنید...")
