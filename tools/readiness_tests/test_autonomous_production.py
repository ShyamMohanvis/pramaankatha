import datetime as dt
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
import wave

ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT), str(ROOT / "tools"),
                str(ROOT / ".agents/skills/pramaankatha-research/tests")]
import current_episode_readiness as gate
import autonomous_pipeline as pipe
from test_intelligence import authorize, fixture


def write(path, value):
    path.write_text(json.dumps(value, indent=2) + "\n", encoding="utf-8")


class AutonomousProductionTests(unittest.TestCase):
    def setUp(self):
        self.scratch = tempfile.TemporaryDirectory(prefix="pkauto-", dir=ROOT.drive + "/")
        self.addCleanup(self.scratch.cleanup)
        self.package = Path(self.scratch.name) / "pk_auto_fixture"
        self.package.mkdir()
        self.now = dt.datetime.now(dt.timezone.utc)
        for folder in ("audio", "evidence"):
            (self.package / folder).mkdir()
        (self.package / "script.md").write_text("Autonomous fixture.\n", encoding="utf-8")
        (self.package / "sources.md").write_text("Source fixture.\n", encoding="utf-8")
        (self.package / "evidence/voice_rights.md").write_text(
            "Indic Tiny TTS Hindi licensed under CC BY 4.0 (commercially permitted).\n", encoding="utf-8"
        )
        write(self.package / "script.json", {"production_id": "pk_auto_fixture", "idea_id": "PK|auto-fixture", "shots": [{"id": "hook", "narration": "test"}]})
        write(self.package / "edit_timeline.json", {"episodeId": "pk_auto_fixture", "fps": 30, "totalFrames": 30, "scenes": [{"sceneId": "hook", "startFrame": 0, "endFrame": 30}], "cues": []})
        (self.package / "stage.ts").write_text("export function renderMainakaFrame() {}\n", encoding="utf-8")
        (self.package / "render.mjs").write_text("// autonomous driver fixture\n", encoding="utf-8")
        write(self.package / "timeline.json", {
            "profile": "autonomous-production-v1",
            "animation_id": "pk_auto_fixture",
            "frames": 30,
            "audio_mode": "narrated",
        })
        with wave.open(str(self.package / "audio/master.wav"), "wb") as track:
            track.setparams((2, 2, 48000, 480, "NONE", "not compressed"))
            track.writeframes(b"\x01\x00" * 960)
        snapshot, decision = fixture(self.now)
        intelligence = authorize("give me a new script", snapshot, decision, self.now)
        write(self.package / gate.INTELLIGENCE, intelligence)
        write(self.package / gate.SNAPSHOT, snapshot)
        write(self.package / "provenance.json", {
            "project": "pramaankatha",
            "episode": "pk_auto_fixture",
            "intelligence_ref": intelligence["evidence_checksum"],
            "audio_review_ref": "elevenlabs-approved-commercial-v4",
            "provider": "elevenlabs",
            "sources": [{"path": "evidence/voice_rights.md", "evidence_ref": "ElevenLabs commercial"}],
            "artwork": [],
            "audio_sources": [],
        })

    def test_autonomous_passes_without_owner_signer_or_ssh_signature(self):
        # Prove check_owner_store is NOT called and no .sig file exists
        with patch.object(gate, "check_owner_store", side_effect=AssertionError("should not require owner signer")):
            report, _ = gate.verify_autonomous(ROOT, self.package, "pk_auto_fixture")
        self.assertEqual(report["status"], "READY_FOR_BOUND_LOCAL_RENDER")
        self.assertEqual(report["profile"], "autonomous-production-v1")
        self.assertEqual(report["authorization_mode"], "AUTONOMOUS_STANDING_POLICY_V1")
        self.assertEqual(report["checks"]["historical_isolation"]["status"], "PASS")
        self.assertFalse((self.package / "readiness-approval.json.sig").exists())

    def test_local_fallback_and_unverified_elevenlabs_blocked(self):
        prov = json.loads((self.package / "provenance.json").read_text(encoding="utf-8"))
        prov["provider"] = "local"
        write(self.package / "provenance.json", prov)
        with self.assertRaisesRegex(ValueError, "ElevenLabs voiceover is locked"):
            gate.verify_autonomous(ROOT, self.package, "pk_auto_fixture")
        prov["provider"] = "elevenlabs"
        prov["audio_review_ref"] = "elevenlabs_testing_only"
        write(self.package / "provenance.json", prov)
        with self.assertRaisesRegex(ValueError, "commercial clearance"):
            gate.verify_autonomous(ROOT, self.package, "pk_auto_fixture")

    def test_corrupted_asset_blocked_in_autonomous(self):
        manifest = gate.draft(ROOT, self.package, "pk_auto_fixture")
        write(self.package / "dependency-manifest.json", manifest)
        (self.package / "stage.ts").write_text("export function renderMainakaFrame() { return 99; }\n", encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "Changed dependency hash or size"):
            gate.verify_autonomous(ROOT, self.package, "pk_auto_fixture")

    def test_persistent_queue_and_audit_events(self):
        db = Path(self.scratch.name) / "jobs.sqlite3"
        conn = pipe.init_db(db)
        try:
            pipe.transition(conn, "pk_auto_fixture", "PK|auto-fixture", "Research", "init")
            pipe.transition(conn, "pk_auto_fixture", "PK|auto-fixture", "Ready", "verified")
            pipe.transition(conn, "pk_auto_fixture", "PK|auto-fixture", "In Production", "attempt 1")
            pipe.transition(conn, "pk_auto_fixture", "PK|auto-fixture", "QA Passed", "ok", candidate_sha="abc", qa_report_path="qa.json")
            row = conn.execute("SELECT state, authorization_mode, attempts FROM jobs WHERE episode_id='pk_auto_fixture'").fetchone()
            self.assertEqual(row, ("QA Passed", "AUTONOMOUS_STANDING_POLICY_V1", 1))
            events = conn.execute("SELECT COUNT(*) FROM audit_events WHERE episode_id='pk_auto_fixture'").fetchone()[0]
            self.assertEqual(events, 4)
        finally:
            conn.close()


if __name__ == "__main__":
    unittest.main()
