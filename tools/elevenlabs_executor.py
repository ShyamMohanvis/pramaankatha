"""Owner-controlled local ElevenLabs Text-to-Speech executor with budget, cache, and isolation checks."""
from __future__ import annotations

from datetime import datetime, timezone
import hashlib
import hmac
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import re
import time
from typing import Any, Callable, Dict, Optional
import urllib.error
import urllib.parse
import urllib.request

OFFICIAL_TTS_HOST = "api.elevenlabs.io"
OFFICIAL_TTS_PATH_RE = re.compile(r"^/v1/text-to-speech/([A-Za-z0-9_-]{8,64})$")
SECRET_PATTERNS = (
    re.compile(r"xi-[A-Za-z0-9_-]{12,}"),
    re.compile(r"sk-[A-Za-z0-9_-]{12,}"),
)

DEFAULT_EXECUTOR_HOME = Path(r"C:\ProgramData\PramaanKatha\elevenlabs-executor")
DEFAULT_HOST = "127.0.0.1"
DEFAULT_PORT = 8789

# Conservative ElevenLabs API model credit multipliers (credits per character).
# Unknown models default conservatively to 1.0 credits/char.
MODEL_CREDIT_MULTIPLIERS: Dict[str, float] = {
    "eleven_multilingual_v2": 1.0,
    "eleven_v4": 1.0,
    "eleven_v3": 1.0,
    "eleven_monolingual_v1": 1.0,
    "eleven_multilingual_v1": 1.0,
    "eleven_flash_v2_5": 0.5,
    "eleven_flash_v2": 0.5,
    "eleven_turbo_v2_5": 0.5,
    "eleven_turbo_v2": 0.5,
}


def estimate_credit_cost(text: str, model_id: str, policy: Optional[Dict[str, Any]] = None) -> int:
    """Compute conservative integer credit reservation using model-specific billing rules."""
    overrides = (policy or {}).get("model_credit_multipliers") or {}
    rate = float(overrides.get(model_id, MODEL_CREDIT_MULTIPLIERS.get(model_id, 1.0)))
    overestimate = float((policy or {}).get("conservative_overestimate_factor", 1.0))
    return max(1, int(math.ceil(len(text) * max(0.5, rate) * max(1.0, overestimate))))


class ExecutorError(RuntimeError):
    """Base sanitized error for the independent ElevenLabs executor."""

    def __init__(
        self,
        code: str,
        message: str,
        status_code: int = 403,
        provider_detail: Optional[Dict[str, Any]] = None,
    ):
        self.code = code
        self.status_code = status_code
        self.provider_detail = provider_detail
        super().__init__(sanitize_text(message))


def sanitize_text(text: str, extra_secret: str = "") -> str:
    cleaned = str(text)
    if extra_secret:
        cleaned = cleaned.replace(extra_secret, "[REDACTED]")
    for pat in SECRET_PATTERNS:
        cleaned = pat.sub("[REDACTED]", cleaned)
    return cleaned


def _parse_provider_error(resp_bytes: bytes, api_key: str = "") -> Dict[str, Any]:
    """Parse ElevenLabs error response body into bounded, sanitized structured fields.

    Never exposes API keys, tokens, or unrestricted raw bodies.
    Handles malformed JSON and unexpected response formats safely.
    """
    result: Dict[str, Any] = {
        "http_status": None,
        "provider_status": None,
        "provider_message": None,
        "invalid_parameter": None,
        "request_id": None,
        "legacy_status": None,
    }
    if not resp_bytes:
        result["provider_message"] = "(empty provider response body)"
        return result

    raw = resp_bytes[:4096]
    raw_str = raw.decode("utf-8", errors="replace").strip()

    try:
        body = json.loads(raw_str)
    except (json.JSONDecodeError, ValueError):
        result["provider_message"] = sanitize_text(raw_str[:200], api_key)
        return result

    if not isinstance(body, dict):
        result["provider_message"] = sanitize_text(raw_str[:200], api_key)
        return result

    detail = body.get("detail")
    if isinstance(detail, dict):
        code_val = detail.get("code") or detail.get("status") or detail.get("type")
        if code_val is not None:
            result["provider_status"] = sanitize_text(str(code_val), api_key)[:64]
        msg_val = detail.get("message") or detail.get("msg") or detail.get("description")
        if msg_val is not None:
            result["provider_message"] = sanitize_text(str(msg_val), api_key)[:200]
        param_val = detail.get("param") or detail.get("parameter")
        if param_val is not None:
            result["invalid_parameter"] = sanitize_text(str(param_val), api_key)[:64]
        if detail.get("request_id") is not None:
            result["request_id"] = sanitize_text(str(detail["request_id"]), api_key)[:64]
        if detail.get("status_code") is not None:
            result["legacy_status"] = sanitize_text(str(detail["status_code"]), api_key)[:64]
    elif isinstance(detail, list) and detail:
        first = detail[0] if isinstance(detail[0], dict) else {}
        loc = first.get("loc") or []
        if isinstance(loc, list) and loc:
            param_parts = [str(x) for x in loc if str(x) not in ("body", "query", "path")]
            if not param_parts:
                param_parts = [str(x) for x in loc[-2:]]
            result["invalid_parameter"] = sanitize_text(".".join(param_parts), api_key)[:64]
        msg_val = first.get("msg") or first.get("message")
        if msg_val is not None:
            result["provider_message"] = sanitize_text(str(msg_val), api_key)[:200]
        result["provider_status"] = "validation_error"
    elif isinstance(detail, str):
        result["provider_status"] = sanitize_text(detail, api_key)[:64]
        result["provider_message"] = sanitize_text(detail, api_key)[:200]
    elif isinstance(body.get("status"), str):
        result["provider_status"] = sanitize_text(str(body["status"]), api_key)[:64]
        if body.get("message") is not None:
            result["provider_message"] = sanitize_text(str(body["message"]), api_key)[:200]
        if body.get("request_id") is not None:
            result["request_id"] = sanitize_text(str(body["request_id"]), api_key)[:64]

    # Check top-level error object (OpenAI / standard JSON API format)
    err_obj = body.get("error")
    if isinstance(err_obj, dict):
        if result["provider_message"] is None and isinstance(err_obj.get("message"), str):
            result["provider_message"] = sanitize_text(err_obj["message"], api_key)[:200]
        if result["provider_status"] is None:
            code_val = err_obj.get("code") or err_obj.get("type")
            if code_val is not None:
                result["provider_status"] = sanitize_text(str(code_val), api_key)[:64]
        if result["invalid_parameter"] is None and isinstance(err_obj.get("param"), str):
            result["invalid_parameter"] = sanitize_text(err_obj["param"], api_key)[:64]
    elif isinstance(err_obj, str) and result["provider_message"] is None:
        result["provider_message"] = sanitize_text(err_obj, api_key)[:200]
        if result["provider_status"] is None:
            result["provider_status"] = sanitize_text(err_obj, api_key)[:64]

    # Check top-level code, type, message, param
    if result["provider_status"] is None and isinstance(body.get("code"), str):
        result["provider_status"] = sanitize_text(body["code"], api_key)[:64]
    if result["provider_status"] is None and isinstance(body.get("type"), str):
        result["provider_status"] = sanitize_text(body["type"], api_key)[:64]
    if result["provider_message"] is None and isinstance(body.get("message"), str):
        result["provider_message"] = sanitize_text(body["message"], api_key)[:200]
    if result["invalid_parameter"] is None and isinstance(body.get("param"), str):
        result["invalid_parameter"] = sanitize_text(body["param"], api_key)[:64]
    if result["legacy_status"] is None and isinstance(body.get("status_code"), (str, int)):
        result["legacy_status"] = sanitize_text(str(body["status_code"]), api_key)[:64]

    # Check other descriptive fields
    if result["provider_message"] is None:
        for k in ("msg", "description", "title", "reason"):
            if isinstance(body.get(k), str):
                result["provider_message"] = sanitize_text(body[k], api_key)[:200]
                break

    # Fail-safe: if provider_message is still None, use sanitized raw body snippet
    if result["provider_message"] is None and raw_str:
        result["provider_message"] = sanitize_text(raw_str[:200], api_key)

    return result


def compute_cache_key(
    text: str,
    voice_id: str,
    model_id: str,
    voice_settings: Dict[str, Any],
    output_format: str = "mp3_44100_128",
    extra_params: Optional[Dict[str, Any]] = None,
) -> str:
    payload = {
        "text": text,
        "voice_id": voice_id,
        "model_id": model_id,
        "voice_settings": voice_settings,
        "output_format": output_format,
        "extra_params": extra_params or {},
    }
    canonical = json.dumps(payload, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()


def compute_script_digest(text: str) -> str:
    normalized = " ".join(text.split())
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):  # noqa: D401
        raise ExecutorError("UNEXPECTED_REDIRECT", "Provider HTTP redirect rejected.", 502)


def default_http_transport(
    url: str,
    headers: Dict[str, str],
    body: bytes,
    timeout_sec: float,
) -> tuple[int, bytes]:
    parsed = urllib.parse.urlsplit(url)
    if parsed.scheme != "https" or parsed.netloc.lower() != OFFICIAL_TTS_HOST:
        raise ExecutorError("UNAPPROVED_ENDPOINT", "Rejected non-official provider host.", 403)
    if not OFFICIAL_TTS_PATH_RE.match(parsed.path):
        raise ExecutorError("UNAPPROVED_ENDPOINT", "Only official /v1/text-to-speech/{voice_id} is permitted.", 403)

    opener = urllib.request.build_opener(_NoRedirectHandler)
    req = urllib.request.Request(url, data=body, headers=headers, method="POST")
    try:
        with opener.open(req, timeout=timeout_sec) as resp:
            return int(resp.status), resp.read()
    except urllib.error.HTTPError as exc:
        if 300 <= exc.code < 400:
            raise ExecutorError("UNEXPECTED_REDIRECT", "Provider HTTP redirect rejected.", 502) from exc
        return int(exc.code), exc.read()
    except TimeoutError as exc:
        raise ExecutorError("PROVIDER_TIMEOUT", "Provider request timed out; execution uncertain.", 504) from exc
    except urllib.error.URLError as exc:
        reason = str(getattr(exc, "reason", ""))
        if "timed out" in reason.lower():
            raise ExecutorError("PROVIDER_TIMEOUT", "Provider request timed out; execution uncertain.", 504) from exc
        raise ExecutorError("PROVIDER_UNAVAILABLE", "Provider network connection failed.", 503) from exc


class _FileLock:
    """Simple cross-platform atomic lockfile with stale-lock guard."""

    def __init__(self, lock_path: Path, timeout_sec: float = 5.0):
        self.lock_path = lock_path
        self.timeout_sec = timeout_sec
        self._fd: Optional[int] = None

    def __enter__(self):
        self.lock_path.parent.mkdir(parents=True, exist_ok=True)
        deadline = time.monotonic() + self.timeout_sec
        while True:
            try:
                self._fd = os.open(str(self.lock_path), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                os.write(self._fd, f"{os.getpid()}".encode("ascii"))
                return self
            except FileExistsError:
                if time.monotonic() >= deadline:
                    raise ExecutorError("CONCURRENCY_BUSY", "Executor lock held by concurrent request.", 429)
                time.sleep(0.02)

    def __exit__(self, exc_type, exc_val, exc_tb):
        if self._fd is not None:
            os.close(self._fd)
            self._fd = None
        try:
            self.lock_path.unlink(missing_ok=True)
        except OSError:
            pass


def _atomic_write_json(path: Path, data: Dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(f".{path.name}.{os.getpid()}.tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, path)


class ElevenLabsExecutor:
    """Enforces standing owner policy, budget reservations, caching, and sanitized provider execution."""

    def __init__(
        self,
        executor_home: Path = DEFAULT_EXECUTOR_HOME,
        workspace_root: Optional[Path] = None,
        transport: Optional[Callable[[str, Dict[str, str], bytes, float], tuple[int, bytes]]] = None,
        now_fn: Optional[Callable[[], datetime]] = None,
    ):
        self.home = Path(executor_home).resolve()
        self.workspace_root = Path(workspace_root).resolve() if workspace_root else None
        self.policy_path = self.home / "policy.json"
        self.key_path = self.home / "elevenlabs.key"
        self.ledger_dir = self.home / "ledger"
        self.ledger_path = self.ledger_dir / "usage_ledger.json"
        self.records_dir = self.ledger_dir / "records"
        self.cache_dir = self.home / "cache"
        self.lock_path = self.ledger_dir / "executor.lock"
        self.transport = transport or default_http_transport
        self.now_fn = now_fn or (lambda: datetime.now(timezone.utc))

        # Refuse storing policy/key inside agent-writable workspace
        if self.workspace_root is not None:
            try:
                self.home.relative_to(self.workspace_root)
            except ValueError:
                pass
            else:
                raise ExecutorError(
                    "ISOLATION_VIOLATION",
                    "Executor policy and key home must reside outside the agent workspace.",
                    403,
                )

    def _load_policy(self) -> Dict[str, Any]:
        if not self.policy_path.is_file():
            raise ExecutorError("POLICY_MISSING", "Owner ElevenLabs policy is not provisioned.", 403)
        try:
            # Use utf-8-sig to strip UTF-8 BOM if present (PowerShell Out-File writes BOM by default)
            raw = self.policy_path.read_text(encoding="utf-8-sig")
            policy = json.loads(raw)
        except (OSError, json.JSONDecodeError) as exc:
            raise ExecutorError("POLICY_INVALID", "Owner ElevenLabs policy is unreadable or malformed.", 403) from exc
        if policy.get("revoked") is True:
            raise ExecutorError("AUTHORIZATION_REVOKED", "Owner ElevenLabs authorization has been revoked.", 403)
        expires = policy.get("expires_utc")
        if not expires:
            raise ExecutorError("AUTHORIZATION_EXPIRED", "Policy missing expires_utc.", 403)
        exp_dt = datetime.fromisoformat(expires.replace("Z", "+00:00"))
        if self.now_fn() >= exp_dt:
            raise ExecutorError("AUTHORIZATION_EXPIRED", "Owner ElevenLabs authorization has expired.", 403)
        return policy

    def _load_api_key(self) -> str:
        if not self.key_path.is_file():
            raise ExecutorError("KEY_MISSING", "ElevenLabs API key is not provisioned in executor store.", 403)
        raw_bytes = self.key_path.read_bytes()
        if not raw_bytes:
            raise ExecutorError("KEY_MISSING", "ElevenLabs API key is empty.", 403)

        if raw_bytes.startswith(b"\xff\xfe") or raw_bytes.startswith(b"\xfe\xff"):
            try:
                decoded = raw_bytes.decode("utf-16")
            except UnicodeDecodeError:
                decoded = raw_bytes.decode("latin-1")
        elif b"\x00" in raw_bytes:
            try:
                decoded = raw_bytes.decode("utf-16-le")
            except UnicodeDecodeError:
                decoded = raw_bytes.replace(b"\x00", b"").decode("utf-8", errors="replace")
        else:
            try:
                decoded = raw_bytes.decode("utf-8-sig")
            except UnicodeDecodeError:
                decoded = raw_bytes.decode("latin-1")

        cleaned = decoded.strip().strip("\"' \t\r\n\ufeff\u200b")
        for prefix in ("xi-api-key:", "api_key:", "bearer ", "key:"):
            if cleaned.lower().startswith(prefix):
                cleaned = cleaned[len(prefix):].strip()
        cleaned = cleaned.strip("\"' \t\r\n\ufeff\u200b")
        key = "".join(c for c in cleaned if c.isalnum() or c in "_-")

        if not key or "your_elevenlabs_api_key" in key.lower():
            raise ExecutorError("KEY_MISSING", "ElevenLabs API key is empty or placeholder.", 403)
        if len(key) < 16:
            raise ExecutorError("KEY_INVALID", "ElevenLabs API key is too short or malformed.", 403)
        return key

    def _load_ledger(self, day_key: str, month_key: str) -> Dict[str, Any]:
        if self.ledger_path.is_file():
            ledger = json.loads(self.ledger_path.read_text(encoding="utf-8"))
        else:
            ledger = {"daily": {}, "monthly": {}, "active_requests": 0}
        ledger.setdefault("daily", {}).setdefault(day_key, {"committed": 0, "reserved": 0})
        ledger.setdefault("monthly", {}).setdefault(month_key, {"committed": 0, "reserved": 0})
        ledger.setdefault("active_requests", 0)
        return ledger

    def execute_tts(self, request: Dict[str, Any]) -> Dict[str, Any]:
        policy = self._load_policy()

        if request.get("project") != policy.get("project", "pramaankatha"):
            raise ExecutorError("UNAUTHORIZED_PROJECT", "Request project does not match authorized scope.", 403)
        op = request.get("operation")
        if op != "text_to_speech" or op not in policy.get("authorized_operations", []):
            raise ExecutorError("UNAPPROVED_OPERATION", "Only text_to_speech operation is permitted.", 403)

        voice_id = str(request.get("voice_id", "")).strip()
        model_id = str(request.get("model_id", "")).strip()
        output_format = str(request.get("output_format", "mp3_44100_128")).strip()
        text = str(request.get("text", "")).strip()
        voice_settings = request.get("voice_settings") or {}
        if not isinstance(voice_settings, dict):
            raise ExecutorError("INVALID_REQUEST", "voice_settings must be an object.", 400)

        if not text:
            raise ExecutorError("INVALID_REQUEST", "Narration text cannot be empty.", 400)
        if voice_id not in policy.get("approved_voice_ids", []):
            raise ExecutorError("UNAUTHORIZED_VOICE", f"Voice ID '{voice_id}' is not in approved policy.", 403)
        if model_id not in policy.get("approved_model_ids", []):
            raise ExecutorError("UNAUTHORIZED_MODEL", f"Model ID '{model_id}' is not in approved policy.", 403)
        if output_format not in policy.get("approved_output_formats", ["mp3_44100_128"]):
            raise ExecutorError("UNAPPROVED_FORMAT", f"Output format '{output_format}' is not permitted.", 403)

        max_chars = int(policy.get("max_chars_per_request", 0))
        if len(text) > max_chars:
            raise ExecutorError(
                "MAX_CHARS_EXCEEDED",
                f"Request length ({len(text)} chars) exceeds policy max_chars_per_request ({max_chars}).",
                403,
            )

        # Script & configuration binding verification
        expected_script_sha = request.get("script_sha256")
        actual_script_sha = compute_script_digest(text)
        if expected_script_sha and expected_script_sha != actual_script_sha:
            raise ExecutorError("SCRIPT_MISMATCH", "Narration text digest differs from bound script_sha256.", 403)

        bindings = policy.get("script_bindings") or {}
        prod_id = request.get("production_id")
        if prod_id and prod_id in bindings and bindings[prod_id] != actual_script_sha:
            raise ExecutorError("SCRIPT_BINDING_MISMATCH", "Narration text fails policy script_bindings.", 403)

        cache_key = compute_cache_key(
            text=text,
            voice_id=voice_id,
            model_id=model_id,
            voice_settings=voice_settings,
            output_format=output_format,
            extra_params=request.get("extra_params"),
        )
        cached_audio = self.cache_dir / f"{cache_key}.bin"
        record_path = self.records_dir / f"{cache_key}.json"

        now = self.now_fn()
        day_key = now.strftime("%Y-%m-%d")
        month_key = now.strftime("%Y-%m")
        credit_cost = estimate_credit_cost(text, model_id, policy)

        # Atomic check + cache reuse + budget reservation
        with _FileLock(self.lock_path):
            if record_path.is_file():
                rec = json.loads(record_path.read_text(encoding="utf-8"))
                status = rec.get("status")
                if status == "COMPLETED" and cached_audio.is_file():
                    audio_bytes = cached_audio.read_bytes()
                    if hashlib.sha256(audio_bytes).hexdigest() == rec.get("audio_sha256"):
                        return {
                            "status": "CACHED",
                            "cache_key": cache_key,
                            "audio_bytes": audio_bytes,
                            "audio_sha256": rec["audio_sha256"],
                            "output_format": output_format,
                            "credits_charged": 0,
                            "voice_id": voice_id,
                            "model_id": model_id,
                        }
                if status in ("IN_FLIGHT", "UNCERTAIN_TIMEOUT"):
                    raise ExecutorError(
                        "UNCERTAIN_EXECUTION",
                        "Prior request is in-flight or timed out; automatic retry blocked to prevent duplicate billing.",
                        409,
                    )

            ledger = self._load_ledger(day_key, month_key)
            conc_limit = int(policy.get("concurrency_limit", 1))
            if ledger["active_requests"] >= conc_limit:
                raise ExecutorError("CONCURRENCY_LIMIT", "Executor concurrency limit reached.", 429)

            daily_budget = int(policy.get("daily_credit_budget", 0))
            monthly_budget = int(policy.get("monthly_credit_budget", 0))
            d_used = ledger["daily"][day_key]["committed"] + ledger["daily"][day_key]["reserved"]
            m_used = ledger["monthly"][month_key]["committed"] + ledger["monthly"][month_key]["reserved"]
            if d_used + credit_cost > daily_budget:
                raise ExecutorError(
                    "DAILY_BUDGET_EXCEEDED",
                    f"Request ({credit_cost} credits) exceeds remaining daily budget ({max(0, daily_budget - d_used)}).",
                    403,
                )
            if m_used + credit_cost > monthly_budget:
                raise ExecutorError(
                    "MONTHLY_BUDGET_EXCEEDED",
                    f"Request ({credit_cost} credits) exceeds remaining monthly budget ({max(0, monthly_budget - m_used)}).",
                    403,
                )

            # Reserve budget & record IN_FLIGHT atomically before network call
            ledger["daily"][day_key]["reserved"] += credit_cost
            ledger["monthly"][month_key]["reserved"] += credit_cost
            ledger["active_requests"] += 1
            _atomic_write_json(self.ledger_path, ledger)
            _atomic_write_json(
                record_path,
                {
                    "cache_key": cache_key,
                    "status": "IN_FLIGHT",
                    "credits": credit_cost,
                    "day": day_key,
                    "month": month_key,
                    "voice_id": voice_id,
                    "model_id": model_id,
                    "created_utc": now.isoformat(),
                },
            )

        # Perform external authenticated HTTP request outside lock
        api_key = ""
        try:
            api_key = self._load_api_key()
            url = f"https://{OFFICIAL_TTS_HOST}/v1/text-to-speech/{voice_id}?output_format={urllib.parse.quote(output_format)}"
            headers = {
                "xi-api-key": api_key,
                "Content-Type": "application/json",
                "Accept": "audio/mpeg",
                "User-Agent": "PramaanKatha-TTS/1.0",
            }
            payload_bytes = json.dumps(
                {
                    "text": text,
                    "model_id": model_id,
                    "voice_settings": voice_settings,
                },
                ensure_ascii=False,
            ).encode("utf-8")

            timeout_sec = float(policy.get("request_timeout_sec", 30.0))
            http_status, resp_bytes = self.transport(url, headers, payload_bytes, timeout_sec)
        except ExecutorError as exc:
            with _FileLock(self.lock_path):
                ledger = self._load_ledger(day_key, month_key)
                ledger["active_requests"] = max(0, ledger["active_requests"] - 1)
                if exc.code == "PROVIDER_TIMEOUT":
                    # Preserve reservation & mark UNCERTAIN_TIMEOUT so no automatic duplicate call occurs
                    _atomic_write_json(
                        record_path,
                        {
                            "cache_key": cache_key,
                            "status": "UNCERTAIN_TIMEOUT",
                            "credits": credit_cost,
                            "day": day_key,
                            "month": month_key,
                            "updated_utc": self.now_fn().isoformat(),
                        },
                    )
                else:
                    ledger["daily"][day_key]["reserved"] = max(0, ledger["daily"][day_key]["reserved"] - credit_cost)
                    ledger["monthly"][month_key]["reserved"] = max(0, ledger["monthly"][month_key]["reserved"] - credit_cost)
                    _atomic_write_json(
                        record_path,
                        {
                            "cache_key": cache_key,
                            "status": "FAILED",
                            "error_code": exc.code,
                            "credits": 0,
                            "updated_utc": self.now_fn().isoformat(),
                        },
                    )
                _atomic_write_json(self.ledger_path, ledger)
            raise

        # Handle HTTP status cleanly without leaking credentials
        if http_status in (401, 403):
            provider_err = _parse_provider_error(resp_bytes, api_key)
            provider_err["http_status"] = http_status
            with _FileLock(self.lock_path):
                ledger = self._load_ledger(day_key, month_key)
                ledger["active_requests"] = max(0, ledger["active_requests"] - 1)
                ledger["daily"][day_key]["reserved"] = max(0, ledger["daily"][day_key]["reserved"] - credit_cost)
                ledger["monthly"][month_key]["reserved"] = max(0, ledger["monthly"][month_key]["reserved"] - credit_cost)
                _atomic_write_json(self.ledger_path, ledger)
                _atomic_write_json(
                    record_path,
                    {
                        "cache_key": cache_key,
                        "status": "FAILED_AUTH",
                        "http_status": http_status,
                        "provider_status": provider_err.get("provider_status"),
                        "provider_message": provider_err.get("provider_message"),
                        "credits": 0,
                        "updated_utc": self.now_fn().isoformat(),
                    },
                )
            pstatus = provider_err.get("provider_status") or "unknown"
            pmsg = provider_err.get("provider_message") or ""
            auth_msg = f"ElevenLabs authentication rejected (HTTP {http_status}). Provider code: {pstatus}."
            if pmsg:
                auth_msg += f" Message: {pmsg[:100]}."
            raise ExecutorError(
                "AUTH_FAILED",
                sanitize_text(auth_msg, api_key),
                401,
                provider_detail=provider_err,
            )

        if http_status != 200 or not resp_bytes:
            provider_err = _parse_provider_error(resp_bytes, api_key)
            provider_err["http_status"] = http_status
            with _FileLock(self.lock_path):
                ledger = self._load_ledger(day_key, month_key)
                ledger["active_requests"] = max(0, ledger["active_requests"] - 1)
                ledger["daily"][day_key]["reserved"] = max(0, ledger["daily"][day_key]["reserved"] - credit_cost)
                ledger["monthly"][month_key]["reserved"] = max(0, ledger["monthly"][month_key]["reserved"] - credit_cost)
                _atomic_write_json(self.ledger_path, ledger)
                _atomic_write_json(
                    record_path,
                    {
                        "cache_key": cache_key,
                        "status": "FAILED_PROVIDER",
                        "http_status": http_status,
                        "provider_status": provider_err.get("provider_status"),
                        "provider_message": provider_err.get("provider_message"),
                        "invalid_parameter": provider_err.get("invalid_parameter"),
                        "request_id": provider_err.get("request_id"),
                        "credits": 0,
                        "updated_utc": self.now_fn().isoformat(),
                    },
                )
            pstatus = provider_err.get("provider_status") or ""
            pmsg = provider_err.get("provider_message") or ""
            pparam = provider_err.get("invalid_parameter") or ""
            req_id = provider_err.get("request_id") or ""
            detail_parts = []
            if pstatus:
                detail_parts.append(f"code={pstatus}")
            if pparam:
                detail_parts.append(f"param={pparam}")
            if pmsg:
                detail_parts.append(f"msg={pmsg[:100]}")
            if req_id:
                detail_parts.append(f"request_id={req_id}")
            detail_str = "; ".join(detail_parts) if detail_parts else "(no structured detail)"
            raise ExecutorError(
                "PROVIDER_ERROR",
                sanitize_text(f"Provider returned HTTP {http_status}: {detail_str}.", api_key),
                502,
                provider_detail=provider_err,
            )

        # Persist validated cache audio & commit budget atomically
        audio_sha = hashlib.sha256(resp_bytes).hexdigest()
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        tmp_audio = cached_audio.with_name(f".{cached_audio.name}.{os.getpid()}.tmp")
        tmp_audio.write_bytes(resp_bytes)
        os.replace(tmp_audio, cached_audio)

        with _FileLock(self.lock_path):
            ledger = self._load_ledger(day_key, month_key)
            ledger["active_requests"] = max(0, ledger["active_requests"] - 1)
            ledger["daily"][day_key]["reserved"] = max(0, ledger["daily"][day_key]["reserved"] - credit_cost)
            ledger["monthly"][month_key]["reserved"] = max(0, ledger["monthly"][month_key]["reserved"] - credit_cost)
            ledger["daily"][day_key]["committed"] += credit_cost
            ledger["monthly"][month_key]["committed"] += credit_cost
            _atomic_write_json(self.ledger_path, ledger)
            _atomic_write_json(
                record_path,
                {
                    "cache_key": cache_key,
                    "status": "COMPLETED",
                    "audio_sha256": audio_sha,
                    "credits": credit_cost,
                    "voice_id": voice_id,
                    "model_id": model_id,
                    "output_format": output_format,
                    "completed_utc": self.now_fn().isoformat(),
                },
            )

        return {
            "status": "GENERATED",
            "cache_key": cache_key,
            "audio_bytes": resp_bytes,
            "audio_sha256": audio_sha,
            "output_format": output_format,
            "credits_charged": credit_cost,
            "voice_id": voice_id,
            "model_id": model_id,
        }


def serve_executor(
    host: str = DEFAULT_HOST,
    port: int = DEFAULT_PORT,
    executor_home: Path = DEFAULT_EXECUTOR_HOME,
) -> ThreadingHTTPServer:
    """Starts the localhost owner-controlled HTTP executor server."""
    executor = ElevenLabsExecutor(executor_home=executor_home)

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, format: str, *args: Any) -> None:  # noqa: A003
            return

        def do_POST(self) -> None:  # noqa: N802
            if self.path != "/v1/synthesize":
                self.send_response(404)
                self.end_headers()
                return
            try:
                policy = executor._load_policy()
                expected_token_sha = str(policy.get("caller_token_sha256") or "").strip()
                if expected_token_sha:
                    supplied = self.headers.get("X-Executor-Token", "").strip()
                    supplied_sha = hashlib.sha256(supplied.encode("utf-8")).hexdigest() if supplied else ""
                    if not supplied or not hmac.compare_digest(supplied_sha, expected_token_sha):
                        raise ExecutorError("CALLER_UNAUTHORIZED", "Missing or invalid local caller token.", 401)
                length = int(self.headers.get("Content-Length", "0"))
                raw = self.rfile.read(length)
                req = json.loads(raw.decode("utf-8"))
                result = executor.execute_tts(req)
                import base64

                out = {
                    "status": result["status"],
                    "cache_key": result["cache_key"],
                    "audio_base64": base64.b64encode(result["audio_bytes"]).decode("ascii"),
                    "audio_sha256": result["audio_sha256"],
                    "output_format": result["output_format"],
                    "credits_charged": result["credits_charged"],
                    "voice_id": result["voice_id"],
                    "model_id": result["model_id"],
                }
                body = json.dumps(out).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except ExecutorError as exc:
                err_payload = {"error": exc.code, "message": str(exc)}
                if exc.provider_detail is not None:
                    err_payload["provider_error"] = exc.provider_detail
                err_body = json.dumps(err_payload).encode("utf-8")
                self.send_response(exc.status_code)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(err_body)))
                self.end_headers()
                self.wfile.write(err_body)

    return ThreadingHTTPServer((host, port), Handler)


if __name__ == "__main__":
    import argparse

    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--serve", action="store_true", help="Run localhost HTTP executor daemon")
    cli.add_argument("--host", default=DEFAULT_HOST)
    cli.add_argument("--port", type=int, default=DEFAULT_PORT)
    cli.add_argument("--home", type=Path, default=DEFAULT_EXECUTOR_HOME)
    parsed = cli.parse_args()
    if parsed.serve:
        server = serve_executor(parsed.host, parsed.port, parsed.home)
        print(f"[ElevenLabsExecutor] Listening on http://{parsed.host}:{parsed.port}")
        server.serve_forever()
    else:
        raise SystemExit("Use --serve under the owner-provisioned executor account.")
