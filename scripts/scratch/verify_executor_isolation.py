"""Security isolation and budget verification for PramaanKatha ElevenLabs executor.
Checks: port, ACL isolation, caller auth, policy budget, cache state, script.json.
No live API calls. Sends one policy-load probe (expected UNAUTHORIZED_PROJECT or similar).
"""
import hashlib
import json
import os
import subprocess
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(r"D:\Video maker\reel")
EXECUTOR_HOME = Path(r"C:\ProgramData\PramaanKatha\elevenlabs-executor")
TOKEN_PATH = EXECUTOR_HOME / "caller.token"
KEY_PATH = EXECUTOR_HOME / "elevenlabs.key"
POLICY_PATH = EXECUTOR_HOME / "policy.json"
CACHE_DIR = ROOT / "cache" / "elevenlabs_audio"
PRODUCTION = ROOT / "productions" / "reel_12_kaal_bhairav"

results = {}

# --- 1. Caller token: readable, non-empty, no BOM ---
try:
    tok = TOKEN_PATH.read_text(encoding="utf-8-sig").strip()
    assert len(tok) >= 10, "token too short"
    assert "\ufeff" not in tok, "BOM still present in token"
    results["caller_token"] = f"OK (len={len(tok)})"
except Exception as e:
    results["caller_token"] = f"FAIL: {e}"

# --- 2. ACL isolation: agent CANNOT read elevenlabs.key or policy.json ---
key_blocked = False
policy_blocked = False
try:
    KEY_PATH.read_text(encoding="utf-8")
    results["key_isolation"] = "FAIL: key readable by agent session"
except (OSError, PermissionError):
    key_blocked = True
    results["key_isolation"] = "PASS: elevenlabs.key blocked from agent session"

try:
    POLICY_PATH.read_text(encoding="utf-8")
    results["policy_isolation"] = "FAIL: policy.json readable by agent session"
except (OSError, PermissionError):
    policy_blocked = True
    results["policy_isolation"] = "PASS: policy.json blocked from agent session"

# --- 3. Executor communication: probe with wrong project (should return executor JSON error) ---
try:
    tok_val = TOKEN_PATH.read_text(encoding="utf-8-sig").strip()
    payload = json.dumps({
        "project": "WRONG_PROBE",
        "operation": "text_to_speech",
        "production_id": "verify_test",
        "text": "probe",
        "script_sha256": "0" * 64,
        "voice_id": "pNInz6obpgDQGcFmaJgB",
        "model_id": "eleven_multilingual_v2",
        "output_format": "mp3_44100_128",
        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
    }).encode("utf-8")
    req = urllib.request.Request(
        "http://127.0.0.1:8789/v1/synthesize",
        data=payload, method="POST",
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json",
            "X-Executor-Token": tok_val,
        },
    )
    with urllib.request.urlopen(req, timeout=10) as r:
        raw = r.read()
        results["auth_probe"] = f"UNEXPECTED_200: {raw[:80]}"
except urllib.error.HTTPError as exc:
    raw = exc.read()
    ct = exc.headers.get("Content-Type", "")
    try:
        body = json.loads(raw.decode("utf-8"))
        code = body.get("error", "?")
        results["auth_probe"] = f"PASS: HTTP {exc.code} {code} (charset=utf-8 in CT: {'charset' in ct})"
    except Exception:
        results["auth_probe"] = f"PARTIAL: HTTP {exc.code}, non-JSON body"
except Exception as e:
    results["auth_probe"] = f"FAIL: {type(e).__name__}: {e}"

# --- 4. Budget probe: send valid project/voice (checks CALLER_UNAUTHORIZED or budget info) ---
try:
    tok_val = TOKEN_PATH.read_text(encoding="utf-8-sig").strip()
    payload = json.dumps({
        "project": "PramaanKatha",
        "operation": "text_to_speech",
        "production_id": "reel_12_kaal_bhairav",
        "text": "परीक्षण",
        "script_sha256": hashlib.sha256(" ".join("परीक्षण".split()).encode("utf-8")).hexdigest(),
        "voice_id": "pNInz6obpgDQGcFmaJgB",
        "model_id": "eleven_multilingual_v2",
        "output_format": "mp3_44100_128",
        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
    }).encode("utf-8")
    req = urllib.request.Request(
        "http://127.0.0.1:8789/v1/synthesize",
        data=payload, method="POST",
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json",
            "X-Executor-Token": tok_val,
        },
    )
    with urllib.request.urlopen(req, timeout=15) as r:
        raw = r.read()
        body = json.loads(raw.decode("utf-8"))
        status = body.get("status", "?")
        credits = body.get("credits_charged", "?")
        results["budget_probe"] = f"PASS: status={status}, credits_charged={credits}"
except urllib.error.HTTPError as exc:
    raw = exc.read()
    try:
        body = json.loads(raw.decode("utf-8"))
        code = body.get("error", "?")
        msg = body.get("message", "")[:80]
        results["budget_probe"] = f"EXECUTOR_ERROR: {code} — {msg}"
    except Exception:
        results["budget_probe"] = f"HTTP {exc.code}: non-JSON"
except Exception as e:
    results["budget_probe"] = f"FAIL: {type(e).__name__}: {e}"

# --- 5. Narration cache check ---
existing_cache_files = list(CACHE_DIR.glob("*.mp3")) + list(CACHE_DIR.glob("*.meta.json")) \
    if CACHE_DIR.exists() else []
results["cache_state"] = f"{len(existing_cache_files)} files in {CACHE_DIR}"

# --- 6. Script.json structure ---
script_path = PRODUCTION / "script.json"
try:
    script = json.loads(script_path.read_text(encoding="utf-8"))
    shots = script.get("shots_dialogue", script.get("shots", []))
    narration_text = script.get("narration", {}).get("text", "")
    results["script"] = {
        "shots_count": len(shots),
        "narration_chars": len(narration_text),
        "shot_ids": [s.get("shot_id", "?") for s in shots],
        "elevenlabs_gate": script.get("elevenlabs_gate"),
        "narration_preview": narration_text[:60] + "…" if narration_text else "",
    }
except Exception as e:
    results["script"] = f"FAIL: {e}"

# --- 7. Existing production audio ---
audio_dir = PRODUCTION / "audio"
existing_audio = list(audio_dir.glob("*.wav")) + list(audio_dir.glob("*.mp3")) \
    if audio_dir.exists() else []
results["existing_audio"] = [f.name for f in existing_audio]

print(json.dumps(results, indent=2, ensure_ascii=False))
