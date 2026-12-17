"""Owner diagnostic: lists available ElevenLabs voices on this account.
Run as Administrator (needs access to protected elevenlabs.key).
Never prints the API key itself.
"""
import json, sys, urllib.error, urllib.request
from pathlib import Path

key_path = Path(r"C:\ProgramData\PramaanKatha\elevenlabs-executor\elevenlabs.key")
try:
    key = key_path.read_text(encoding="utf-8-sig").strip()
except (OSError, PermissionError) as e:
    print(f"ERROR: Cannot read key: {e}")
    sys.exit(1)

if not key or "your_elevenlabs_api_key" in key.lower():
    print("ERROR: Key is empty or placeholder")
    sys.exit(1)

print(f"Key loaded: {len(key)} chars (not displayed)")

# 1. List voices
req = urllib.request.Request(
    "https://api.elevenlabs.io/v1/voices",
    headers={"xi-api-key": key, "Accept": "application/json"},
    method="GET",
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        data = json.load(r)
        voices = data.get("voices", [])
        print(f"\nVoices on account: {len(voices)}")
        print("-" * 60)
        for v in voices:
            labels = v.get("labels", {})
            lang = labels.get("language", "?")
            use_case = labels.get("use_case", "?")
            print(f"  id={v['voice_id']!r:48s} name={v['name']!r} lang={lang} use_case={use_case} cat={v.get('category','?')}")
except urllib.error.HTTPError as e:
    print(f"HTTP {e.code}: {e.read()[:300]}")
    sys.exit(1)
except Exception as e:
    print(f"ERROR: {e}")
    sys.exit(1)

# 2. Test a 1-char TTS call with the first available voice to verify API access
if voices:
    test_voice = voices[0]["voice_id"]
    test_name = voices[0]["name"]
    print(f"\n--- Test TTS with first voice: {test_name!r} ({test_voice}) ---")
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{test_voice}?output_format=mp3_44100_128"
    body = json.dumps({
        "text": "नमस्ते",
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
    }, ensure_ascii=False).encode("utf-8")
    req2 = urllib.request.Request(url, data=body, method="POST",
        headers={"xi-api-key": key, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    try:
        with urllib.request.urlopen(req2, timeout=20) as r:
            audio = r.read()
            print(f"TTS SUCCESS: {len(audio)} bytes of audio for {test_name!r}")
            print(f"USE THIS VOICE_ID: {test_voice!r}")
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            err = json.loads(raw)
            print(f"TTS HTTP {e.code}: {json.dumps(err, ensure_ascii=False)}")
        except Exception:
            print(f"TTS HTTP {e.code}: {raw[:300]!r}")
    except Exception as e:
        print(f"TTS ERROR: {e}")
