"""Quick probe: test if stripping style/use_speaker_boost fixes the HTTP 400."""
import hashlib, json, urllib.error, urllib.request
from pathlib import Path

TOKEN_PATH = Path(r"C:\ProgramData\PramaanKatha\elevenlabs-executor\caller.token")
token = TOKEN_PATH.read_text(encoding="utf-8-sig").strip()
test_text = "ब्रह्मा जी का पाँचवाँ सिर"  # first shot fragment, 27 chars

def probe(label, voice_id, voice_settings):
    payload = json.dumps({
        "project": "PramaanKatha",
        "operation": "text_to_speech",
        "production_id": "reel_12_kaal_bhairav",
        "text": test_text,
        "script_sha256": hashlib.sha256(" ".join(test_text.split()).encode("utf-8")).hexdigest(),
        "voice_id": voice_id,
        "model_id": "eleven_multilingual_v2",
        "output_format": "mp3_44100_128",
        "voice_settings": voice_settings,
    }, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        "http://127.0.0.1:8789/v1/synthesize", data=payload, method="POST",
        headers={"Content-Type": "application/json", "Accept": "application/json",
                 "X-Executor-Token": token},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = json.loads(r.read().decode("utf-8"))
            return f"SUCCESS status={body.get('status')} credits={body.get('credits_charged')}"
    except urllib.error.HTTPError as exc:
        body = exc.read()
        try:
            d = json.loads(body.decode("utf-8"))
            return f"HTTP {exc.code} {d.get('error')} | {d.get('message','')[:80]}"
        except Exception:
            return f"HTTP {exc.code}: {body[:120]!r}"
    except Exception as e:
        return f"ERROR: {e}"

ADAM_ID = "pNInz6obpgDQGcFmaJgB"

# Test 1: full settings (original — expects 400)
print(f"[A] full settings (Adam):         {probe('A', ADAM_ID, {'stability':0.65,'similarity_boost':0.80,'style':0.25,'use_speaker_boost':True})}")
# Test 2: minimal settings (no style/speaker_boost)
print(f"[B] minimal settings (Adam):      {probe('B', ADAM_ID, {'stability':0.65,'similarity_boost':0.80})}")
# Test 3: eleven_v4 model with minimal settings
print(f"[C] eleven_v4 minimal (Adam):     {probe('C', ADAM_ID, {'stability':0.65,'similarity_boost':0.80})}")
