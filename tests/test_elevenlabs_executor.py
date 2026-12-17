"""Offline security and functional tests for PramaanKatha ElevenLabs executor & client."""

from __future__ import annotations

import hashlib
import io
import json
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.error
from datetime import datetime, timezone
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from tools.elevenlabs_client import ExternalActionBlockedError, SanctionedElevenLabsClient
from tools.elevenlabs_executor import (
    ElevenLabsExecutor,
    ExecutorError,
    compute_script_digest,
    default_http_transport,
    estimate_credit_cost,
)
from tools.elevenlabs_narration_pipeline import run_production_narration


def _make_valid_mp3_bytes(tmp_dir: Path) -> bytes:
    """Synthesize a real short silent MP3 offline via ffmpeg for audio staging tests."""
    mp3_path = tmp_dir / "tone.mp3"
    cmd = [
        "ffmpeg",
        "-y",
        "-f",
        "lavfi",
        "-i",
        "anullsrc=r=44100:cl=mono",
        "-t",
        "0.6",
        "-q:a",
        "9",
        str(mp3_path),
    ]
    res = subprocess.run(cmd, capture_output=True, check=False)
    if res.returncode != 0:
        raise RuntimeError(f"ffmpeg failed generating test mp3: {res.stderr.decode('utf-8', 'replace')}")
    return mp3_path.read_bytes()


class TestElevenLabsExecutor(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.tmp_path = Path(self.tmp.name).resolve()
        self.workspace = self.tmp_path / "workspace"
        self.workspace.mkdir(parents=True, exist_ok=True)
        self.exec_home = self.tmp_path / "programdata_executor"
        self.exec_home.mkdir(parents=True, exist_ok=True)
        self.fake_key = "sk_fake_test_secret_9876543210"
        (self.exec_home / "elevenlabs.key").write_text(self.fake_key, encoding="utf-8")
        self.now = datetime(2026, 11, 25, 12, 0, 0, tzinfo=timezone.utc)
        self._write_policy()

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def _write_policy(self, **overrides) -> None:
        policy = {
            "project": "PramaanKatha",
            "authorized_operations": ["text_to_speech"],
            "approved_voice_ids": ["czQ9pLzjRaF61EAYjcPC", "pNInz6obpgDQGcFmaJgB", "3OUAuH7CeDSQhCCijs1Y"],
            "approved_model_ids": ["eleven_multilingual_v2", "eleven_v4"],
            "approved_output_formats": ["mp3_44100_128"],
            "max_chars_per_request": 500,
            "daily_credit_budget": 100,
            "monthly_credit_budget": 300,
            "concurrency_limit": 2,
            "expires_utc": "2026-12-31T23:59:59Z",
            "revoked": False,
            "script_bindings": {},
        }
        policy.update(overrides)
        (self.exec_home / "policy.json").write_text(json.dumps(policy), encoding="utf-8")

    def _base_request(self, text: str = "Kaal Bhairav guards Kashi.") -> dict:
        return {
            "project": "PramaanKatha",
            "operation": "text_to_speech",
            "production_id": "reel_12_kaal_bhairav",
            "text": text,
            "script_sha256": compute_script_digest(text),
            "voice_id": "pNInz6obpgDQGcFmaJgB",
            "model_id": "eleven_multilingual_v2",
            "output_format": "mp3_44100_128",
            "voice_settings": {"stability": 0.65, "similarity_boost": 0.8},
        }

    def test_01_unauthorized_project_or_operation_rejected(self) -> None:
        executor = ElevenLabsExecutor(self.exec_home, self.workspace, now_fn=lambda: self.now)
        req = self._base_request()
        req["project"] = "OtherProject"
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(req)
        self.assertEqual(ctx.exception.code, "UNAUTHORIZED_PROJECT")

        req = self._base_request()
        req["operation"] = "voice_cloning"
        with self.assertRaises(ExecutorError) as ctx2:
            executor.execute_tts(req)
        self.assertEqual(ctx2.exception.code, "UNAPPROVED_OPERATION")

    def test_02_authorized_request_with_fake_provider(self) -> None:
        calls = []

        def fake_transport(url, headers, body, timeout):
            calls.append((url, headers, json.loads(body.decode("utf-8"))))
            return 200, b"FAKE_MP3_AUDIO_BYTES"

        executor = ElevenLabsExecutor(
            self.exec_home, self.workspace, transport=fake_transport, now_fn=lambda: self.now
        )
        res = executor.execute_tts(self._base_request("Namaste Kashi"))
        self.assertEqual(res["status"], "GENERATED")
        self.assertEqual(res["audio_bytes"], b"FAKE_MP3_AUDIO_BYTES")
        self.assertEqual(res["credits_charged"], len("Namaste Kashi"))
        self.assertEqual(len(calls), 1)
        self.assertEqual(
            calls[0][0],
            "https://api.elevenlabs.io/v1/text-to-speech/pNInz6obpgDQGcFmaJgB?output_format=mp3_44100_128",
        )
        self.assertEqual(calls[0][1]["xi-api-key"], self.fake_key)

    def test_03_expired_or_revoked_authorization_rejected(self) -> None:
        self._write_policy(expires_utc="2026-11-24T00:00:00Z")
        executor = ElevenLabsExecutor(self.exec_home, self.workspace, now_fn=lambda: self.now)
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        self.assertEqual(ctx.exception.code, "AUTHORIZATION_EXPIRED")

        self._write_policy(revoked=True)
        with self.assertRaises(ExecutorError) as ctx2:
            executor.execute_tts(self._base_request())
        self.assertEqual(ctx2.exception.code, "AUTHORIZATION_REVOKED")

    def test_04_tampered_script_sha256_rejected(self) -> None:
        executor = ElevenLabsExecutor(self.exec_home, self.workspace, now_fn=lambda: self.now)
        req = self._base_request("Original text")
        req["text"] = "Tampered text"
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(req)
        self.assertEqual(ctx.exception.code, "SCRIPT_MISMATCH")

    def test_05_unauthorized_voice_or_model_rejected(self) -> None:
        executor = ElevenLabsExecutor(self.exec_home, self.workspace, now_fn=lambda: self.now)
        req = self._base_request()
        req["voice_id"] = "unapproved_voice_123"
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(req)
        self.assertEqual(ctx.exception.code, "UNAUTHORIZED_VOICE")

        req = self._base_request()
        req["model_id"] = "unapproved_model_v9"
        with self.assertRaises(ExecutorError) as ctx2:
            executor.execute_tts(req)
        self.assertEqual(ctx2.exception.code, "UNAUTHORIZED_MODEL")

    def test_06_daily_and_monthly_budget_exceeded_rejected(self) -> None:
        self._write_policy(daily_credit_budget=20, monthly_credit_budget=50)
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (200, b"AUDIO"),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request("A" * 25))
        self.assertEqual(ctx.exception.code, "DAILY_BUDGET_EXCEEDED")

        self._write_policy(daily_credit_budget=100, monthly_credit_budget=15)
        with self.assertRaises(ExecutorError) as ctx2:
            executor.execute_tts(self._base_request("A" * 20))
        self.assertEqual(ctx2.exception.code, "MONTHLY_BUDGET_EXCEEDED")

    def test_07_duplicate_request_reuses_cache_without_extra_spend(self) -> None:
        calls = 0

        def fake_transport(u, h, b, t):
            nonlocal calls
            calls += 1
            return 200, b"CACHED_AUDIO_OK"

        executor = ElevenLabsExecutor(
            self.exec_home, self.workspace, transport=fake_transport, now_fn=lambda: self.now
        )
        client = SanctionedElevenLabsClient(
            workspace_root=self.workspace,
            cache_dir=self.workspace / "cache",
            executor=executor,
        )
        r1 = client.synthesize(
            production_id="reel_12",
            text="Repeat line",
            voice_id="pNInz6obpgDQGcFmaJgB",
            model_id="eleven_multilingual_v2",
            voice_settings={"stability": 0.65},
        )
        r2 = client.synthesize(
            production_id="reel_12",
            text="Repeat line",
            voice_id="pNInz6obpgDQGcFmaJgB",
            model_id="eleven_multilingual_v2",
            voice_settings={"stability": 0.65},
        )
        self.assertEqual(r1["status"], "GENERATED")
        self.assertEqual(r2["status"], "CACHED")
        self.assertEqual(r2["credits_charged"], 0)
        self.assertEqual(calls, 1)

    def test_08_concurrent_budget_reservations_enforce_limit(self) -> None:
        self._write_policy(daily_credit_budget=30, monthly_credit_budget=30, concurrency_limit=2)
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (200, b"OK"),
            now_fn=lambda: self.now,
        )
        outcomes = []
        lock = threading.Lock()

        def worker(idx: int):
            try:
                res = executor.execute_tts(self._base_request(f"Shot {idx} text 20ch"))
                with lock:
                    outcomes.append(res["status"])
            except ExecutorError as exc:
                with lock:
                    outcomes.append(exc.code)

        threads = [threading.Thread(target=worker, args=(i,)) for i in range(3)]
        for t in threads:
            t.start()
        for t in threads:
            t.join()

        self.assertEqual(outcomes.count("GENERATED"), 1)
        self.assertGreaterEqual(outcomes.count("DAILY_BUDGET_EXCEEDED"), 2)

    def test_09_credential_leakage_sanitized_in_errors(self) -> None:
        def leaking_transport(u, h, b, t):
            return 401, f"Invalid xi-api-key: {self.fake_key}".encode("utf-8")

        executor = ElevenLabsExecutor(
            self.exec_home, self.workspace, transport=leaking_transport, now_fn=lambda: self.now
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request("Leak check"))
        self.assertNotIn(self.fake_key, str(ctx.exception))
        self.assertEqual(ctx.exception.code, "AUTH_FAILED")

    def test_10_redirect_rejected_by_default_http_transport(self) -> None:
        redirect_err = urllib.error.HTTPError(
            "https://api.elevenlabs.io/v1/text-to-speech/pNInz6obpgDQGcFmaJgB",
            302,
            "Found",
            hdrs={"Location": "https://evil.example/steal"},
            fp=io.BytesIO(b""),
        )
        with mock.patch("urllib.request.OpenerDirector.open", side_effect=redirect_err):
            with self.assertRaises(ExecutorError) as ctx:
                default_http_transport(
                    "https://api.elevenlabs.io/v1/text-to-speech/pNInz6obpgDQGcFmaJgB",
                    {"xi-api-key": self.fake_key},
                    b"{}",
                    10.0,
                )
        self.assertEqual(ctx.exception.code, "UNEXPECTED_REDIRECT")

    def test_11_timeout_sets_uncertain_lock_and_blocks_blind_retry(self) -> None:
        def timeout_transport(u, h, b, t):
            raise ExecutorError("PROVIDER_TIMEOUT", "Provider request timed out; execution uncertain.", 504)

        executor = ElevenLabsExecutor(
            self.exec_home, self.workspace, transport=timeout_transport, now_fn=lambda: self.now
        )
        req = self._base_request("Timeout lock text")
        with self.assertRaises(ExecutorError) as ctx1:
            executor.execute_tts(req)
        self.assertEqual(ctx1.exception.code, "PROVIDER_TIMEOUT")

        with self.assertRaises(ExecutorError) as ctx2:
            executor.execute_tts(req)
        self.assertEqual(ctx2.exception.code, "UNCERTAIN_EXECUTION")

    def test_12_policy_inside_workspace_rejected(self) -> None:
        bad_home = self.workspace / "elevenlabs-policy"
        bad_home.mkdir(parents=True, exist_ok=True)
        with self.assertRaises(ExecutorError) as ctx:
            ElevenLabsExecutor(bad_home, self.workspace)
        self.assertEqual(ctx.exception.code, "ISOLATION_VIOLATION")

    def test_13_unapproved_endpoint_rejected_by_transport(self) -> None:
        with self.assertRaises(ExecutorError) as ctx:
            default_http_transport(
                "https://api.elevenlabs.io/v1/user/subscription",
                {"xi-api-key": self.fake_key},
                b"{}",
                10.0,
            )
        self.assertEqual(ctx.exception.code, "UNAPPROVED_ENDPOINT")

    def test_14_client_fails_closed_when_executor_unreachable(self) -> None:
        client = SanctionedElevenLabsClient(
            workspace_root=self.workspace,
            cache_dir=self.workspace / "empty_cache",
            executor_url="http://127.0.0.1:59999/v1/synthesize",
        )
        with self.assertRaises(ExternalActionBlockedError) as ctx:
            client.synthesize(
                production_id="reel_12",
                text="Should fail closed",
                voice_id="pNInz6obpgDQGcFmaJgB",
                model_id="eleven_multilingual_v2",
                voice_settings={"stability": 0.65},
            )
        self.assertIn("EXTERNAL ACTION BLOCKED", str(ctx.exception))

    def test_15_generated_audio_stages_cleanly_via_stage_narration(self) -> None:
        mp3_bytes = _make_valid_mp3_bytes(self.tmp_path)
        prod_id = "reel_test_stage"
        prod_dir = self.workspace / "productions" / prod_id
        prod_dir.mkdir(parents=True, exist_ok=True)
        script_payload = {
            "production_id": prod_id,
            "shots": [
                {"id": "shot_01", "narration": "Kashi ke kotwal Kaal Bhairav."}
            ],
        }
        (prod_dir / "script.json").write_text(json.dumps(script_payload), encoding="utf-8")

        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (200, mp3_bytes),
            now_fn=lambda: self.now,
        )
        client = SanctionedElevenLabsClient(
            workspace_root=self.workspace,
            cache_dir=self.workspace / "cache",
            executor=executor,
        )
        summary = run_production_narration(prod_id, root=self.workspace, client=client)
        staged = summary["staged"]
        self.assertEqual(staged["production_id"], prod_id)
        self.assertEqual(staged["review_state"], "PENDING_OWNER_REVIEW")
        self.assertFalse(staged["publish_approved"])
        self.assertGreater(staged["duration_seconds"], 0.1)
        self.assertTrue(Path(summary["master_wav"]).exists())
        provider_file = prod_dir / "audio" / "shots" / "shot_01_provider.mp3"
        self.assertTrue(provider_file.exists())
        self.assertEqual(provider_file.read_bytes(), mp3_bytes)
        timing = json.loads(Path(summary["timing_json"]).read_text(encoding="utf-8"))
        self.assertEqual(timing["shot_timing_source"], "ffprobe_decoded_shot_wav")
        self.assertEqual(timing["word_timing_source"], "ESTIMATED_PROPORTIONAL_UNALIGNED")
        self.assertFalse(timing["word_timings_verified"])

    def test_16_model_specific_conservative_credit_estimation(self) -> None:
        self.assertEqual(estimate_credit_cost("A" * 10, "eleven_multilingual_v2"), 10)
        self.assertEqual(estimate_credit_cost("A" * 11, "eleven_flash_v2_5"), 6)
        self.assertEqual(estimate_credit_cost("A" * 10, "unknown_future_model"), 10)
        self.assertEqual(
            estimate_credit_cost("A" * 10, "eleven_multilingual_v2", {"conservative_overestimate_factor": 1.2}),
            12,
        )

    def test_17_refuses_to_overwrite_approved_narration(self) -> None:
        prod_id = "reel_approved_locked"
        prod_dir = self.workspace / "productions" / prod_id
        audio_dir = prod_dir / "audio"
        audio_dir.mkdir(parents=True, exist_ok=True)
        (prod_dir / "script.json").write_text(
            json.dumps({"production_id": prod_id, "shots": [{"id": "s1", "narration": "Approved"}]}),
            encoding="utf-8",
        )
        (audio_dir / "narration_manifest.json").write_text(
            json.dumps({"production_id": prod_id, "voice_approved": True}),
            encoding="utf-8",
        )
        executor = ElevenLabsExecutor(self.exec_home, self.workspace, now_fn=lambda: self.now)
        client = SanctionedElevenLabsClient(workspace_root=self.workspace, executor=executor)
        with self.assertRaises(PermissionError):
            run_production_narration(prod_id, root=self.workspace, client=client)

    def test_18_provider_error_voice_not_found_fixture(self) -> None:
        fixture_body = json.dumps({
            "detail": {
                "status": "voice_not_found",
                "message": "Voice with ID pNInz6obpgDQGcFmaJgB not found.",
                "request_id": "req_voice_001",
            }
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (400, fixture_body),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        exc = ctx.exception
        self.assertEqual(exc.code, "PROVIDER_ERROR")
        self.assertEqual(exc.status_code, 502)
        self.assertIsNotNone(exc.provider_detail)
        self.assertEqual(exc.provider_detail["provider_status"], "voice_not_found")
        self.assertEqual(exc.provider_detail["request_id"], "req_voice_001")
        self.assertIn("code=voice_not_found", str(exc))
        self.assertNotIn(self.fake_key, str(exc))

    def test_19_provider_error_invalid_voice_id_fixture(self) -> None:
        fixture_body = json.dumps({
            "detail": [
                {
                    "loc": ["path", "voice_id"],
                    "msg": "Invalid voice ID format",
                    "type": "value_error",
                }
            ]
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (422, fixture_body),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        exc = ctx.exception
        self.assertEqual(exc.code, "PROVIDER_ERROR")
        self.assertEqual(exc.status_code, 502)
        self.assertIsNotNone(exc.provider_detail)
        self.assertEqual(exc.provider_detail["provider_status"], "validation_error")
        self.assertEqual(exc.provider_detail["invalid_parameter"], "voice_id")
        self.assertIn("param=voice_id", str(exc))
        self.assertNotIn(self.fake_key, str(exc))

    def test_20_provider_error_invalid_api_key_fixture(self) -> None:
        fixture_body = json.dumps({
            "detail": {
                "status": "invalid_api_key",
                "message": "Invalid API key provided.",
                "request_id": "req_key_002",
            }
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (401, fixture_body),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        exc = ctx.exception
        self.assertEqual(exc.code, "AUTH_FAILED")
        self.assertEqual(exc.status_code, 401)
        self.assertIsNotNone(exc.provider_detail)
        self.assertEqual(exc.provider_detail["provider_status"], "invalid_api_key")
        self.assertIn("invalid_api_key", str(exc))
        self.assertNotIn(self.fake_key, str(exc))

    def test_21_provider_error_quota_exceeded_fixture(self) -> None:
        fixture_body = json.dumps({
            "detail": {
                "status": "quota_exceeded",
                "message": "Character quota exceeded.",
                "request_id": "req_quota_003",
            }
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (429, fixture_body),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        exc = ctx.exception
        self.assertEqual(exc.code, "PROVIDER_ERROR")
        self.assertEqual(exc.status_code, 502)
        self.assertIsNotNone(exc.provider_detail)
        self.assertEqual(exc.provider_detail["provider_status"], "quota_exceeded")
        self.assertIn("code=quota_exceeded", str(exc))
        self.assertNotIn(self.fake_key, str(exc))

    def test_22_provider_error_model_access_denied_fixture(self) -> None:
        fixture_body = json.dumps({
            "detail": {
                "status": "model_access_denied",
                "message": "Your subscription does not include access to this model.",
                "request_id": "req_model_004",
            }
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (403, fixture_body),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        exc = ctx.exception
        self.assertEqual(exc.code, "AUTH_FAILED")
        self.assertEqual(exc.status_code, 401)
        self.assertIsNotNone(exc.provider_detail)
        self.assertEqual(exc.provider_detail["provider_status"], "model_access_denied")
        self.assertIn("model_access_denied", str(exc))
        self.assertNotIn(self.fake_key, str(exc))

    def test_23_provider_error_invalid_request_settings_fixture(self) -> None:
        fixture_body = json.dumps({
            "detail": [
                {
                    "loc": ["body", "voice_settings", "style"],
                    "msg": "field not permitted on current plan",
                    "type": "value_error",
                }
            ]
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (400, fixture_body),
            now_fn=lambda: self.now,
        )
        with self.assertRaises(ExecutorError) as ctx:
            executor.execute_tts(self._base_request())
        exc = ctx.exception
        self.assertEqual(exc.code, "PROVIDER_ERROR")
        self.assertEqual(exc.status_code, 502)
        self.assertIsNotNone(exc.provider_detail)
        self.assertEqual(exc.provider_detail["provider_status"], "validation_error")
        self.assertEqual(exc.provider_detail["invalid_parameter"], "voice_settings.style")
        self.assertIn("param=voice_settings.style", str(exc))
        self.assertNotIn(self.fake_key, str(exc))

    def test_24_provider_error_malformed_and_unexpected_format(self) -> None:
        from tools.elevenlabs_executor import _parse_provider_error

        # HTML error body
        html_res = _parse_provider_error(b"<html><body>502 Bad Gateway</body></html>", self.fake_key)
        self.assertIsNone(html_res["provider_status"])

        # Non-dict JSON
        list_res = _parse_provider_error(b"[1, 2, 3]", self.fake_key)
        self.assertIsNone(list_res["provider_status"])

        # Empty body
        empty_res = _parse_provider_error(b"", self.fake_key)
        self.assertIsNone(empty_res["provider_status"])

        # Legacy flat format
        legacy_res = _parse_provider_error(
            b'{"status": "custom_err", "message": "something failed"}',
            self.fake_key,
        )
        self.assertEqual(legacy_res["provider_status"], "custom_err")
        self.assertEqual(legacy_res["provider_message"], "something failed")

    def test_25_provider_error_oversized_payload_truncated(self) -> None:
        from tools.elevenlabs_executor import _parse_provider_error

        huge_msg = "X" * 10000
        huge_body = json.dumps({"detail": {"status": "overflow", "message": huge_msg}}).encode("utf-8")
        res = _parse_provider_error(huge_body, self.fake_key)
        # Should parse safely or truncate without error
        if res["provider_message"]:
            self.assertLessEqual(len(res["provider_message"]), 200)

    def test_26_client_surfaces_provider_error_detail(self) -> None:
        fixture_body = json.dumps({
            "detail": {
                "status": "voice_not_found",
                "message": "Voice not found",
            }
        }).encode("utf-8")
        executor = ElevenLabsExecutor(
            self.exec_home,
            self.workspace,
            transport=lambda u, h, b, t: (400, fixture_body),
            now_fn=lambda: self.now,
        )
        client = SanctionedElevenLabsClient(workspace_root=self.workspace, executor=executor)
        with self.assertRaises(ExternalActionBlockedError) as ctx:
            client.synthesize(
                production_id="reel_12_kaal_bhairav",
                text="Test text",
                voice_id="pNInz6obpgDQGcFmaJgB",
                model_id="eleven_multilingual_v2",
                voice_settings={},
                use_cache=False,
            )
        exc = ctx.exception
        self.assertIsNotNone(exc.provider_error)
        self.assertEqual(exc.provider_error["provider_status"], "voice_not_found")
        self.assertIn("voice_not_found", str(exc))

    def test_27_api_key_bom_stripped_safely(self) -> None:
        # Write elevenlabs.key with UTF-8 BOM
        bom_key = "\ufeffsk_bom_test_key_12345"
        (self.exec_home / "elevenlabs.key").write_text(bom_key, encoding="utf-8")
        executor = ElevenLabsExecutor(self.exec_home, self.workspace, now_fn=lambda: self.now)
        loaded = executor._load_api_key()
        self.assertEqual(loaded, "sk_bom_test_key_12345")
        self.assertNotIn("\ufeff", loaded)

        # Write elevenlabs.key with UTF-16 LE (null bytes)
        utf16_key = "sk_utf16_test_key_98765".encode("utf-16-le")
        (self.exec_home / "elevenlabs.key").write_bytes(utf16_key)
        loaded_utf16 = executor._load_api_key()
        self.assertEqual(loaded_utf16, "sk_utf16_test_key_98765")
        self.assertNotIn("\x00", loaded_utf16)

        # Write elevenlabs.key with prefix and quotes
        (self.exec_home / "elevenlabs.key").write_text('"xi-api-key: sk_quoted_test_key_55555"', encoding="utf-8")
        loaded_quoted = executor._load_api_key()
        self.assertEqual(loaded_quoted, "sk_quoted_test_key_55555")


if __name__ == "__main__":
    unittest.main()
