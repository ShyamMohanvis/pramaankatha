"""Offline denial checks at the real project entrypoints."""
import contextlib
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
import wave

from distribution.cli import cmd_publish
from distribution.publishers import GovernanceBlockError, get_publisher
from growth.openseo.client.openseo_client import OpenSEOClient

ROOT = Path(__file__).resolve().parents[1]


class ProjectSecurity(unittest.TestCase):
    def test_forged_release_and_direct_submission_are_blocked(self):
        for plat in ("youtube", "instagram", "facebook", "threads"):
            pub = get_publisher(plat)
            with self.subTest(platform=plat), patch.object(pub, "get_auth_status") as auth, \
                    patch.object(pub, "prepare_publish_payload") as prepare:
                for changed in ("old.mp4", "changed.mp4"):
                    with self.assertRaises(GovernanceBlockError):
                        pub.execute_upload(Path(changed), {"destination": "invalid", "candidate_hash": "0" * 64},
                                           dry_run=False, publish_approved=True, approver="OWNER")
                auth.assert_not_called()
                prepare.assert_not_called()
            with self.assertRaises(GovernanceBlockError):
                pub._do_upload({"publish_approved": True})

    def test_cli_authorize_exits_before_staging(self):
        from argparse import Namespace
        with patch("distribution.cli.ScheduleEngine") as schedule, contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(cmd_publish(Namespace(authorize=True, dry_run=False)), 2)
            schedule.assert_not_called()

    def test_public_checks_never_call_transport_or_echo_query(self):
        with patch("urllib.request.urlopen") as network:
            pub = get_publisher("youtube")
            for value in ("https://untrusted.invalid/shorts/o2OY1Pmet1I?token=fixture",
                          "http://www.youtube.com/shorts/o2OY1Pmet1I"):
                result = pub.verify_public_url(value)
                self.assertEqual(result["status"], "INVALID_DESTINATION")
                self.assertNotIn("fixture", str(result))
            result = pub.verify_public_url("https://www.youtube.com/shorts/o2OY1Pmet1I")
            self.assertEqual(result["status"], "BLOCKED_EXTERNAL_CHECK")
            network.assert_not_called()

    def test_owner_audio_staging_is_versioned_local_and_review_only(self):
        sys.path.insert(0, str(ROOT / "tools"))
        self.addCleanup(sys.path.pop, 0)
        from stage_narration import stage
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            source = root / "sample.wav"
            with wave.open(str(source), "wb") as wav:
                wav.setparams((1, 2, 8000, 8000, "NONE", "PCM"))
                wav.writeframes(b"\0\0" * 8000)
            episode = {"production_id": "fixture", "narration": {"text": "Reviewed line"}}
            timing = {"production_id": "fixture", "script_sha256": hashlib.sha256(b"Reviewed line").hexdigest(),
                      "duration_seconds": 1, "segments": [{"start_seconds": 0, "end_seconds": 1}]}
            (root / "manifest.json").write_text(json.dumps(episode))
            (root / "timing.json").write_text(json.dumps(timing))
            result = stage(root, source, "manifest.json", "timing.json")
            self.assertFalse(result["voice_approved"])
            self.assertEqual(result["review_state"], "PENDING_OWNER_REVIEW")
            self.assertEqual(stage(root, source, "manifest.json", "timing.json"), result)
            versions = list((root / "review/skill-learning/narration-staging").iterdir())
            self.assertEqual(len(versions), 1)
            self.assertEqual((versions[0] / "original.wav").read_bytes(), source.read_bytes())
            timing["duration_seconds"] = 2
            (root / "timing.json").write_text(json.dumps(timing))
            with self.assertRaisesRegex(ValueError, "duration"):
                stage(root, source, "manifest.json", "timing.json")

    def test_paid_routes_exit_before_token_or_transport(self):
        routes = {
            "scripts/daily_four.py": ["--mode", "voice"],
            "scripts/batch_2026_11_21.py": ["--action", "full_prep"],
            "scripts/check_quota.py": [],
            "scripts/elevenlabs/generate_auditions.py": [],
            "scripts/elevenlabs/synthesize_full_narration.py": [],
            "scripts/elevenlabs/inspect_user_voice.py": [],
            "scripts/elevenlabs/test_connection.py": [],
            "growth/experiments/krishna_sudama_hook_01/generate_hook_audition.py": [],
        }
        # The sanctioned executor and cache may both be live on the operator host.
        # Exercise the actual entry point in a child with a cold cache and no network.
        offline_child = """
import runpy
import sys
import urllib.error
import urllib.request
from unittest.mock import patch

from tools.elevenlabs_client import SanctionedElevenLabsClient


def deny_socket(event, args):
    if event in {"socket.connect", "socket.getaddrinfo", "socket.sendto",
                 "socket.gethostbyname", "socket.gethostbyaddr", "socket.getnameinfo"}:
        raise PermissionError("PK_OFFLINE_NETWORK_DENIED")


def deny_transport(*args, **kwargs):
    raise urllib.error.URLError("offline denial fixture")


sys.addaudithook(deny_socket)
sys.argv = sys.argv[1:]
with patch.object(SanctionedElevenLabsClient, "lookup_verified_cache", return_value=None), \\
     patch.object(SanctionedElevenLabsClient, "_load_caller_token", return_value=""), \\
     patch.object(urllib.request, "urlopen", side_effect=deny_transport):
    runpy.run_path(sys.argv[0], run_name="__main__")
"""
        for path, args in routes.items():
            with self.subTest(path=path):
                run = subprocess.run([sys.executable, "-B", "-c", offline_child,
                                      str(ROOT / path), *args], cwd=ROOT,
                                     capture_output=True, timeout=15)
                self.assertNotEqual(run.returncode, 0)
                self.assertIn(b"EXTERNAL ACTION BLOCKED", run.stderr)

    def test_openseo_caller_budget_and_retries_do_not_reach_network(self):
        with tempfile.TemporaryDirectory() as temp, patch("urllib.request.urlopen") as network:
            client = OpenSEOClient(server_url="https://untrusted.invalid/?t=fixture",
                                   api_key="fixture", budget_usd=100, cache_dir=temp)
            for _ in range(2):
                status = client.check_connection()
                self.assertEqual(status["status"], "BLOCKED_EXTERNAL_AUTHORIZATION")
                self.assertFalse(status["connected"])
            self.assertFalse(client.verify_mcp_protocol()["live_research_operational"])
            network.assert_not_called()

    def test_audio_cache_refuses_outside_paths_and_new_download(self):
        from audio.sound_design.sound_search import OpenverseAudioSearcher
        with tempfile.TemporaryDirectory() as temp, patch("requests.get") as network:
            root = Path(temp)
            source = root / "fx/approved.wav"
            source.parent.mkdir()
            source.write_bytes(b"immutable cache")
            audio = OpenverseAudioSearcher(root, None)
            self.assertEqual(audio.download_and_standardize({}, "approved.wav", "fx"), source)
            self.assertIsNone(audio.download_and_standardize({"url": "https://untrusted.invalid"},
                                                             "new.wav", "fx"))
            with self.assertRaises(ValueError):
                audio.download_and_standardize({}, "../approved.wav", "fx")
            self.assertEqual(source.read_bytes(), b"immutable cache")
            network.assert_not_called()
