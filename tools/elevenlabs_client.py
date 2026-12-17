"""Sanctioned local client for PramaanKatha ElevenLabs Text-to-Speech.

Routes narration synthesis requests through the independent local executor
(HTTP on 127.0.0.1:8789 or an injected executor instance for offline tests),
reusing verified workspace caches first and failing closed with
``EXTERNAL ACTION BLOCKED`` when independent authorization is unavailable.
"""

from __future__ import annotations

import base64
import hashlib
import json
import os
import subprocess
import tempfile
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any, Callable, Dict, Optional

from tools.elevenlabs_executor import (
    DEFAULT_HOST,
    DEFAULT_PORT,
    ElevenLabsExecutor,
    ExecutorError,
    compute_cache_key,
    compute_script_digest,
    sanitize_text,
)

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_CACHE_DIR = WORKSPACE_ROOT / "cache" / "elevenlabs_audio"


class ExternalActionBlockedError(RuntimeError):
    """Raised when independent ElevenLabs authorization is unavailable or denied."""

    def __init__(self, message: str, provider_error: Optional[Dict[str, Any]] = None):
        super().__init__(message)
        self.provider_error = provider_error


def _sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _ffprobe_audio_info(audio_path: Path) -> Dict[str, Any]:
    """Inspect an audio file via ffprobe to verify a valid audio stream and duration."""
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "stream=codec_type,sample_rate,channels",
        "-show_entries",
        "format=duration",
        "-of",
        "json",
        str(audio_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"ffprobe failed for {audio_path}: {sanitize_text(res.stderr)}")
    payload = json.loads(res.stdout or "{}")
    streams = payload.get("streams") or []
    audio_streams = [s for s in streams if s.get("codec_type") == "audio"]
    if len(audio_streams) != 1:
        raise RuntimeError(f"Expected 1 audio stream in {audio_path}, found {len(audio_streams)}")
    duration = float((payload.get("format") or {}).get("duration") or 0.0)
    if duration <= 0.0:
        raise RuntimeError(f"Invalid audio duration ({duration}s) in {audio_path}")
    return {
        "duration_seconds": duration,
        "sample_rate": int(audio_streams[0].get("sample_rate") or 0),
        "channels": int(audio_streams[0].get("channels") or 0),
    }


def convert_to_master_wav(source_bytes: bytes, dest_wav: Path, sample_rate: int = 48000, channels: int = 2) -> Dict[str, Any]:
    """Convert raw MP3/audio bytes into a normalized 48kHz stereo WAV file and validate with ffprobe."""
    dest_wav.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
        tmp.write(source_bytes)
        tmp_path = Path(tmp.name)
    try:
        cmd = [
            "ffmpeg",
            "-y",
            "-i",
            str(tmp_path),
            "-ar",
            str(sample_rate),
            "-ac",
            str(channels),
            "-c:a",
            "pcm_s16le",
            str(dest_wav),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, check=False)
        if res.returncode != 0:
            raise RuntimeError(f"ffmpeg conversion failed: {sanitize_text(res.stderr)}")
    finally:
        tmp_path.unlink(missing_ok=True)
    return _ffprobe_audio_info(dest_wav)


class SanctionedElevenLabsClient:
    """Client that enforces cache-first synthesis and sanctioned executor routing."""

    def __init__(
        self,
        *,
        workspace_root: Path = WORKSPACE_ROOT,
        cache_dir: Path = DEFAULT_CACHE_DIR,
        executor: Optional[ElevenLabsExecutor] = None,
        executor_url: Optional[str] = None,
        http_poster: Optional[Callable[[str, Dict[str, Any]], Dict[str, Any]]] = None,
    ) -> None:
        self.workspace_root = Path(workspace_root).resolve()
        self.cache_dir = Path(cache_dir).resolve()
        self.executor = executor
        host = os.environ.get("PRAMAANKATHA_EXECUTOR_HOST", DEFAULT_HOST)
        port = int(os.environ.get("PRAMAANKATHA_EXECUTOR_PORT", str(DEFAULT_PORT)))
        self.executor_url = executor_url or f"http://{host}:{port}/v1/synthesize"
        self.http_poster = http_poster or self._default_http_post

    @staticmethod
    def _load_caller_token() -> str:
        env_tok = os.environ.get("PRAMAANKATHA_EXECUTOR_TOKEN", "").strip()
        if env_tok:
            # Strip UTF-8 BOM (\ufeff) if present (Windows text files may include BOM)
            return env_tok.lstrip("\ufeff").strip()
        token_file = Path(r"C:\ProgramData\PramaanKatha\elevenlabs-executor\caller.token")
        if token_file.is_file():
            try:
                # Use utf-8-sig to automatically strip BOM if present
                raw = token_file.read_text(encoding="utf-8-sig").strip()
                return raw
            except OSError:
                return ""
        return ""

    @staticmethod
    def _default_http_post(url: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        if os.environ.get("VIDEO_VERIFY_OFFLINE") == "1":
            raise ExternalActionBlockedError("EXTERNAL ACTION BLOCKED: offline video verification.")
        body = json.dumps(payload).encode("utf-8")
        headers = {"Content-Type": "application/json", "Accept": "application/json"}
        caller_token = SanctionedElevenLabsClient._load_caller_token()
        if caller_token:
            headers["X-Executor-Token"] = caller_token
        req = urllib.request.Request(
            url,
            data=body,
            method="POST",
            headers=headers,
        )
        try:
            with urllib.request.urlopen(req, timeout=65) as resp:
                raw = resp.read()  # bytes; decode explicitly to avoid latin-1 default
                return json.loads(raw.decode("utf-8"))
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="replace")
            provider_error = None
            try:
                parsed = json.loads(err_body)
                code = parsed.get("error", "EXECUTOR_ERROR")
                msg = sanitize_text(parsed.get("message", err_body))
                provider_error = parsed.get("provider_error")
            except json.JSONDecodeError:
                code = f"HTTP_{exc.code}"
                msg = sanitize_text(err_body)
            prov_str = f" [provider: {provider_error}]" if provider_error else ""
            raise ExternalActionBlockedError(
                f"EXTERNAL ACTION BLOCKED: executor rejected request ({code}): {msg}{prov_str}",
                provider_error=provider_error,
            ) from exc
        except urllib.error.URLError as exc:
            raise ExternalActionBlockedError(
                f"EXTERNAL ACTION BLOCKED: independent ElevenLabs executor is unavailable ({sanitize_text(str(exc.reason))})."
            ) from exc
        except Exception as exc:
            raise ExternalActionBlockedError(
                f"EXTERNAL ACTION BLOCKED: executor communication failed ({sanitize_text(str(exc))})."
            ) from exc

    def _cache_paths(self, cache_key: str, output_format: str) -> tuple[Path, Path]:
        ext = "wav" if output_format.startswith("pcm_") else "mp3"
        return self.cache_dir / f"{cache_key}.{ext}", self.cache_dir / f"{cache_key}.meta.json"

    def lookup_verified_cache(
        self,
        *,
        text: str,
        voice_id: str,
        model_id: str,
        voice_settings: Dict[str, Any],
        output_format: str = "mp3_44100_128",
    ) -> Optional[Dict[str, Any]]:
        """Return cached audio only if cache metadata and SHA-256 checksum match."""
        cache_key = compute_cache_key(text, voice_id, model_id, voice_settings, output_format)
        audio_path, meta_path = self._cache_paths(cache_key, output_format)
        if not audio_path.exists() or not meta_path.exists():
            return None
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            return None
        audio_bytes = audio_path.read_bytes()
        if not audio_bytes:
            return None
        digest = _sha256_bytes(audio_bytes)
        if meta.get("cache_key") != cache_key or meta.get("audio_sha256") != digest:
            return None
        return {
            "status": "CACHED",
            "cache_key": cache_key,
            "audio_bytes": audio_bytes,
            "audio_sha256": digest,
            "output_format": output_format,
            "credits_charged": 0,
            "voice_id": voice_id,
            "model_id": model_id,
            "cache_path": str(audio_path),
        }

    def _store_cache(self, result: Dict[str, Any]) -> None:
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        cache_key = str(result["cache_key"])
        output_format = str(result["output_format"])
        audio_bytes = result["audio_bytes"]
        audio_path, meta_path = self._cache_paths(cache_key, output_format)
        audio_path.write_bytes(audio_bytes)
        meta = {
            "cache_key": cache_key,
            "audio_sha256": result["audio_sha256"],
            "output_format": output_format,
            "voice_id": result["voice_id"],
            "model_id": result["model_id"],
        }
        meta_path.write_text(json.dumps(meta, indent=2), encoding="utf-8")

    def synthesize(
        self,
        *,
        production_id: str,
        text: str,
        voice_id: str,
        model_id: str,
        voice_settings: Dict[str, Any],
        output_format: str = "mp3_44100_128",
        script_sha256: Optional[str] = None,
        use_cache: bool = True,
    ) -> Dict[str, Any]:
        """Synthesize narration via verified local cache or sanctioned local executor."""
        if use_cache:
            cached = self.lookup_verified_cache(
                text=text,
                voice_id=voice_id,
                model_id=model_id,
                voice_settings=voice_settings,
                output_format=output_format,
            )
            if cached is not None:
                return cached

        request_payload = {
            "project": "PramaanKatha",
            "operation": "text_to_speech",
            "production_id": production_id,
            "text": text,
            "script_sha256": script_sha256 or compute_script_digest(text),
            "voice_id": voice_id,
            "model_id": model_id,
            "output_format": output_format,
            "voice_settings": voice_settings,
        }

        if self.executor is not None:
            try:
                result = self.executor.execute_tts(request_payload)
            except ExecutorError as exc:
                raise ExternalActionBlockedError(
                    f"EXTERNAL ACTION BLOCKED: {exc.code}: {sanitize_text(str(exc))}",
                    provider_error=exc.provider_detail,
                ) from exc
        else:
            response = self.http_poster(self.executor_url, request_payload)
            if "audio_base64" not in response:
                raise ExternalActionBlockedError(
                    "EXTERNAL ACTION BLOCKED: executor response missing audio payload."
                )
            audio_bytes = base64.b64decode(response["audio_base64"])
            result = {
                "status": response.get("status", "GENERATED"),
                "cache_key": response["cache_key"],
                "audio_bytes": audio_bytes,
                "audio_sha256": response["audio_sha256"],
                "output_format": response.get("output_format", output_format),
                "credits_charged": int(response.get("credits_charged", 0)),
                "voice_id": response.get("voice_id", voice_id),
                "model_id": response.get("model_id", model_id),
            }

        if _sha256_bytes(result["audio_bytes"]) != result["audio_sha256"]:
            raise ExternalActionBlockedError(
                "EXTERNAL ACTION BLOCKED: audio checksum verification failed."
            )
        if use_cache:
            self._store_cache(result)
        return result


def estimate_word_timings(text: str, duration_seconds: float) -> list[Dict[str, Any]]:
    """Estimate proportional per-word timings across an audio duration without /with-timestamps."""
    tokens = [t for t in text.split() if t]
    if not tokens or duration_seconds <= 0.0:
        return []
    total_chars = sum(max(1, len(t)) for t in tokens)
    cursor = 0.0
    words: list[Dict[str, Any]] = []
    for tok in tokens:
        span = duration_seconds * (max(1, len(tok)) / total_chars)
        w_start = round(cursor, 3)
        w_end = round(min(duration_seconds, cursor + span), 3)
        words.append(
            {
                "word": tok,
                "start": w_start,
                "end": w_end,
                "duration": round(max(0.0, w_end - w_start), 3),
            }
        )
        cursor += span
    return words


def fail_closed_exit(exc: BaseException) -> None:
    """Exit non-zero printing a sanitized EXTERNAL ACTION BLOCKED message to stderr."""
    msg = sanitize_text(str(exc))
    if "EXTERNAL ACTION BLOCKED" not in msg:
        msg = f"EXTERNAL ACTION BLOCKED: {msg}"
    raise SystemExit(msg)
