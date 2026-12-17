"""Diagnose policy.json issue by probing different executor error codes."""
import json
import urllib.error
import urllib.request
from pathlib import Path

token_file = Path(r"C:\ProgramData\PramaanKatha\elevenlabs-executor\caller.token")
token = token_file.read_text(encoding="utf-8-sig").strip() if token_file.is_file() else ""
print(f"Token loaded: {bool(token)}, len={len(token)}")

# Send a request with the CORRECT project name to get past POLICY checks and reach auth checks
payload = {
    "project": "PramaanKatha",
    "operation": "text_to_speech",
    "production_id": "reel_12_kaal_bhairav",
    "text": "परीक्षण",
    "script_sha256": "abc",
    "voice_id": "pNInz6obpgDQGcFmaJgB",
    "model_id": "eleven_multilingual_v2",
    "output_format": "mp3_44100_128",
    "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
}
body = json.dumps(payload).encode("utf-8")
req = urllib.request.Request(
    "http://127.0.0.1:8789/v1/synthesize",
    data=body,
    method="POST",
    headers={
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-Executor-Token": token,
    },
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        raw = r.read()
        print(f"Success 200. bytes[:80]: {raw[:80]!r}")
        result = json.loads(raw.decode("utf-8"))
        print(f"Status: {result.get('status')}, Credits: {result.get('credits_charged')}")
except urllib.error.HTTPError as exc:
    raw = exc.read()
    ct = exc.headers.get("Content-Type", "NONE")
    print(f"HTTP {exc.code}. Content-Type: {ct}")
    decoded = raw.decode("utf-8", errors="replace")
    result = json.loads(decoded)
    print(f"Error code: {result.get('error')}")
    print(f"Message: {result.get('message')}")
except Exception as exc:
    print(f"Exception: {type(exc).__name__}: {exc}")
