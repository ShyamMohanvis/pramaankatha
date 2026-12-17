import datetime as dt
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch
import wave


ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT), str(ROOT / "tools"),
                str(ROOT / ".agents/skills/pramaankatha-research/tests")]
import current_episode_readiness as gate
from test_intelligence import authorize, fixture


EPISODE = "pk_readiness_fixture"


def write(path, value):
    path.write_text(json.dumps(value, indent=2) + "\n", encoding="utf-8")


class ReadinessTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.scratch = tempfile.TemporaryDirectory(prefix="pkrtest-", dir=ROOT.drive + "/")
        cls.addClassCleanup(cls.scratch.cleanup)
        cls.directory = Path(cls.scratch.name)
        cls.key = cls.directory / "owner-test"
        cls.trust = cls.directory / "allowed-signers"
        subprocess.run([str(gate.SSH), "-t", "ed25519", "-q", "-f", str(cls.key), "-N", ""],
                       check=True, capture_output=True, timeout=15)
        public = cls.key.with_suffix(".pub").read_text(encoding="utf-8").strip()
        cls.trust.write_text(f"{gate.PRINCIPAL} {public}\n", encoding="utf-8")

    def setUp(self):
        self.package = self.directory / self._testMethodName
        self.package.mkdir()
        self.now = dt.datetime.now(dt.timezone.utc)
        for folder in ("audio", "evidence", "artwork"):
            (self.package / folder).mkdir()
        (self.package / "script.md").write_text("Offline fixture script.\n", encoding="utf-8")
        (self.package / "sources.md").write_text("Fixture reference.\n", encoding="utf-8")
        (self.package / "evidence/passage.md").write_text("Reviewed fixture passage.\n", encoding="utf-8")
        (self.package / "artwork/study.png").write_bytes(b"offline review reference")
        with wave.open(str(self.package / "audio/master.wav"), "wb") as track:
            track.setparams((1, 2, 48000, 480, "NONE", "not compressed"))
            track.writeframes(b"\x00\x00" * 480)
        snapshot, decision = fixture(self.now)
        intelligence = authorize("give me a new script", snapshot, decision, self.now)
        write(self.package / gate.INTELLIGENCE, intelligence)
        write(self.package / gate.SNAPSHOT, snapshot)
        self.provenance = {
            "project": "pramaankatha", "episode": EPISODE,
            "intelligence_ref": intelligence["evidence_checksum"], "audio_review_ref": "fixture-audio",
            "provider": "local", "sources": [{"path": "evidence/passage.md", "evidence_ref": "fixture-source"}],
            "artwork": [{"path": "artwork/study.png", "evidence_ref": "fixture-rights"}], "audio_sources": [],
        }
        write(self.package / "provenance.json", self.provenance)
        write(self.package / "timeline.json", {
            "animation_id": "daily01_ramayana_hanuman", "frames": 919, "audio_mode": "narrated",
        })
        self.manifest = self.package / "dependency-manifest.json"
        self.receipt = self.package / "readiness-approval.json"
        self.signature = self.package / "readiness-approval.json.sig"

    def draft_local(self):
        files, _, _ = gate.package_dependencies(self.package, EPISODE)
        records = {}
        for name, path in files.items():
            meta = path.stat()
            records[name] = {"bytes": meta.st_size, "sha256": gate.sha_file(path),
                             "identity": [meta.st_dev, meta.st_ino]}
        return {"schema": 1, "project": "pramaankatha", "episode": EPISODE, "profile": gate.PROFILE,
                "dependencies": records}

    def approve(self, manifest=None, missing_approval=None, release="SEPARATE_APPROVAL_REQUIRED"):
        write(self.manifest, self.draft_local() if manifest is None else manifest)
        approvals = {"creative": "review-1", "technical": "review-2", "rights": "review-3",
                     "script_and_sources": "review-4"}
        if missing_approval:
            approvals.pop(missing_approval)
        write(self.receipt, {
            "schema": 1, "project": "pramaankatha", "episode": EPISODE,
            "decision": "APPROVED_FOR_LOCAL_RENDER",
            "manifest_sha256": hashlib.sha256(self.manifest.read_bytes()).hexdigest(),
            "expires_utc": (self.now + dt.timedelta(hours=1)).isoformat().replace("+00:00", "Z"),
            "approvals": approvals, "provider_authorization": None, "release": release,
        })
        subprocess.run([str(gate.SSH), "-Y", "sign", "-q", "-f", str(self.key), "-n",
                        gate.NAMESPACE, str(self.receipt)], check=True, capture_output=True, timeout=15)

    def validate(self, incidents=()):
        manifest, files, _ = gate.read_approved(self.package, EPISODE, self.trust, self.now)
        gate.dependency_checks(manifest["dependencies"], files, incidents, {})

    def test_complete_independent_approval_and_live_global_checks(self):
        self.approve(gate.draft(ROOT, self.package, EPISODE))
        report, confirm = gate.verify_episode(ROOT, self.package, EPISODE, self.trust)
        self.assertEqual(report["status"], "READY_FOR_BOUND_LOCAL_RENDER")
        self.assertEqual(report["bindings"]["frames"], 919)
        self.assertEqual(report["release"], "SEPARATE_APPROVAL_REQUIRED")
        confirm()
        (self.package / "script.md").write_bytes(b"later unauthorized change")
        with self.assertRaisesRegex(ValueError, "changed after readiness"):
            confirm()

    def test_missing_required_asset(self):
        self.approve()
        (self.package / "audio/master.wav").unlink()
        with self.assertRaisesRegex(ValueError, "Missing episode dependencies"):
            self.validate()

    def test_changed_asset_hash(self):
        self.approve()
        (self.package / "artwork/study.png").write_bytes(b"changed")
        with self.assertRaisesRegex(ValueError, "Changed dependency hash"):
            self.validate()

    def test_incident_bytes_cannot_be_aliased(self):
        self.approve()
        audio = self.package / "audio/master.wav"
        with self.assertRaisesRegex(ValueError, "Unresolved incident"):
            self.validate([{"path": "unrelated/old.wav", "observed_sha256": gate.sha_file(audio)}])

    def test_undeclared_dependency(self):
        self.approve()
        (self.package / "audio/undeclared.wav").write_bytes(b"unexpected")
        with self.assertRaisesRegex(ValueError, "Undeclared episode dependencies"):
            self.validate()

    def test_missing_transitive_manifest_row(self):
        proposal = self.draft_local()
        proposal["dependencies"].pop("episode/evidence/passage.md")
        self.approve(proposal)
        with self.assertRaisesRegex(ValueError, "Undeclared dependencies"):
            self.validate()

    def test_missing_creative_approval(self):
        self.approve(missing_approval="creative")
        with self.assertRaisesRegex(ValueError, "Missing creative approval"):
            self.validate()

    def test_provider_requires_own_authorization(self):
        self.provenance["provider"] = "elevenlabs"
        write(self.package / "provenance.json", self.provenance)
        self.approve()
        with self.assertRaisesRegex(ValueError, "Missing provider authorization"):
            self.validate()
        self.signature.unlink()
        self.provenance["provider"] = "local"
        write(self.package / "provenance.json", self.provenance)
        self.approve(release="APPROVED")
        with self.assertRaisesRegex(ValueError, "Release must be approved independently"):
            self.validate()

    def test_foreign_dependency_is_rejected(self):
        self.approve()
        self.provenance["sources"][0]["path"] = "../../AI Reel/foreign.md"
        write(self.package / "provenance.json", self.provenance)
        with self.assertRaisesRegex(ValueError, "Unsafe dependency path"):
            self.validate()

    def test_changed_animation_locked_file_fails_even_if_declared(self):
        source = ROOT / "src/renderer/animation/deterministic_clock.ts"
        copy = self.package / source.name
        shutil.copyfile(source, copy)
        with copy.open("ab") as stream:
            stream.write(b"\n// fixture changed")
        expected = gate.read_required(ROOT / "ANIMATION_LOCK.json")["manifest"]["files"]
        with self.assertRaisesRegex(ValueError, "Changed dependency hash"):
            gate.dependency_checks(
                {"pk/" + source.relative_to(ROOT).as_posix():
                 {"sha256": expected[source.relative_to(ROOT).as_posix()], "bytes": source.stat().st_size}},
                {"pk/" + source.relative_to(ROOT).as_posix(): copy}, (), {},
            )

    def test_substituted_lock_cannot_be_approved(self):
        lock = self.package / "ANIMATION_LOCK.json"
        shutil.copyfile(ROOT / lock.name, lock)
        lock.write_bytes(lock.read_bytes() + b"\n")
        with self.assertRaisesRegex(ValueError, "Locked animation"):
            gate.check_pins(self.package)

    def test_changed_manifest_invalidates_signature_binding(self):
        self.approve()
        manifest = gate.read_required(self.manifest)
        manifest["dependencies"]["episode/script.md"]["bytes"] += 1
        write(self.manifest, manifest)
        with self.assertRaisesRegex(ValueError, "Approval receipt no longer matches"):
            self.validate()

    def test_edited_receipt_cannot_self_approve(self):
        self.approve()
        with self.subTest("valid signature cannot outlive the receipt"):
            with self.assertRaisesRegex(ValueError, "expired"):
                gate.read_approved(self.package, EPISODE, self.trust, self.now + dt.timedelta(hours=2))
        with self.subTest("signed by an untrusted key"):
            # Keep test-only keys out of the closed episode inventory.
            other = self.directory / "untrusted-key"
            subprocess.run([str(gate.SSH), "-t", "ed25519", "-q", "-f", str(other), "-N", ""],
                           check=True, capture_output=True, timeout=15)
            other_trust = other.with_suffix(".allowed")
            public = other.with_suffix(".pub").read_text(encoding="utf-8").strip()
            other_trust.write_text(f"{gate.PRINCIPAL} {public}\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "did not verify"):
                gate.read_approved(self.package, EPISODE, other_trust, self.now)
        receipt = gate.read_required(self.receipt)
        receipt["approvals"]["creative"] = "unverified value"
        write(self.receipt, receipt)
        with self.assertRaisesRegex(ValueError, "signature"):
            self.validate()
        with self.subTest("unsigned package"):
            self.signature.unlink()
            with self.assertRaises(FileNotFoundError):
                self.validate()

    def test_history_remains_blocked_through_original_verifier(self):
        report = gate.history_status(ROOT)
        self.assertEqual(report["status"], "BLOCKED_MISSING_PATHS")
        self.assertIn("daily01_ramayana_hanuman_master.mp4", " ".join(report["missing_paths"]))
        result = subprocess.run([sys.executable, "-B", "tools/verify_cross_agent.py"],
                                cwd=ROOT, capture_output=True, text=True, timeout=60)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Original media paths changed", result.stderr)

    def test_existence_only_history_never_reports_pass(self):
        folder = self.package / "review/cross-agent"
        folder.mkdir(parents=True)
        write(folder / "CORE_MEDIA_CATALOG.json", {"media": [{"path": "script.md"}]})
        self.assertEqual(gate.history_status(self.package)["status"],
                         "FULL_HISTORICAL_VERIFICATION_REQUIRED")

    def test_render_routes_only_the_approved_bindings(self):
        (self.package / "renders").mkdir()
        report = {"bindings": {"animation_id": "daily01_ramayana_hanuman", "frames": 919,
                               "audio": "audio/master.wav"}}
        target = self.package / "renders" / EPISODE / "candidate.mp4"
        with (
            patch.object(gate, "ROOT", self.package),
            patch.dict(gate.os.environ, {}, clear=True),
            patch.object(gate, "verify_live", return_value=(report, lambda: None)) as verify,
            patch("scripts.managed_daily_render._render_bound_episode", return_value=target) as render,
        ):
            self.assertEqual(gate.render_live(EPISODE)["candidate"], str(target))
            verify.assert_called_once_with(EPISODE)
            self.assertEqual(render.call_args.args, ("daily01_ramayana_hanuman",
                                                     self.package / "audio/master.wav", target, 919))
            self.assertTrue(callable(render.call_args.kwargs["before_export"]))
        # The guarded export hook must stop a job whose approved input changed.
        checks = iter((None, ValueError("approved input changed")))

        def confirm():
            failure = next(checks)
            if failure:
                raise failure

        def attempt_export(*args, before_export):
            before_export()
            target.write_bytes(b"would be exported only after the gate")
            return target

        with (
            patch.object(gate, "ROOT", self.package),
            patch.dict(gate.os.environ, {}, clear=True),
            patch.object(gate, "verify_live", return_value=(report, confirm)),
            patch("scripts.managed_daily_render._render_bound_episode", side_effect=attempt_export),
        ):
            with self.assertRaisesRegex(ValueError, "approved input changed"):
                gate.render_live(EPISODE)
            self.assertFalse(target.exists())

    def test_render_does_not_fall_back_after_gate_failure(self):
        with (
            patch.dict(gate.os.environ, {}, clear=True),
            patch.object(gate, "verify_live", side_effect=ValueError("fixture blocked")),
            patch("scripts.managed_daily_render._render_bound_episode") as render,
        ):
            with self.assertRaisesRegex(ValueError, "fixture blocked"):
                gate.render_live(EPISODE)
            render.assert_not_called()


class EpisodeLocalReadinessTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.scratch = tempfile.TemporaryDirectory(prefix="pkep-", dir=ROOT.drive + "/")
        cls.addClassCleanup(cls.scratch.cleanup)
        cls.directory = Path(cls.scratch.name)
        cls.key = cls.directory / "owner-test"
        cls.trust = cls.directory / "allowed-signers"
        subprocess.run([str(gate.SSH), "-t", "ed25519", "-q", "-f", str(cls.key), "-N", ""],
                       check=True, capture_output=True, timeout=15)
        public = cls.key.with_suffix(".pub").read_text(encoding="utf-8").strip()
        cls.trust.write_text(f"{gate.PRINCIPAL} {public}\n", encoding="utf-8")

    def setUp(self):
        self.package = self.directory / self._testMethodName
        self.package.mkdir()
        self.now = dt.datetime.now(dt.timezone.utc)
        for folder in ("audio", "evidence"):
            (self.package / folder).mkdir()
        (self.package / "script.md").write_text("Episode-local fixture.\n", encoding="utf-8")
        (self.package / "sources.md").write_text("Source fixture.\n", encoding="utf-8")
        (self.package / "evidence/passage.md").write_text("Passage fixture.\n", encoding="utf-8")
        write(self.package / "script.json", {"production_id": "pk_local_fixture", "shots": [{"id": "hook", "narration": "test"}]})
        write(self.package / "edit_timeline.json", {"episodeId": "pk_local_fixture", "fps": 30, "totalFrames": 30, "scenes": [{"sceneId": "hook", "startFrame": 0, "endFrame": 30}], "cues": []})
        (self.package / "stage.ts").write_text("export function renderMainakaFrame() {}\n", encoding="utf-8")
        (self.package / "render.mjs").write_text("// episode-local driver fixture\n", encoding="utf-8")
        write(self.package / "timeline.json", {
            "profile": "episode-local-v1",
            "animation_id": "pk_local_fixture",
            "frames": 30,
            "audio_mode": "narrated",
        })
        with wave.open(str(self.package / "audio/master.wav"), "wb") as track:
            track.setparams((1, 2, 48000, 480, "NONE", "not compressed"))
            track.writeframes(b"\x00\x00" * 480)
        snapshot, decision = fixture(self.now)
        intelligence = authorize("give me a new script", snapshot, decision, self.now)
        write(self.package / gate.INTELLIGENCE, intelligence)
        write(self.package / gate.SNAPSHOT, snapshot)
        write(self.package / "provenance.json", {
            "project": "pramaankatha",
            "episode": "pk_local_fixture",
            "intelligence_ref": intelligence["evidence_checksum"],
            "audio_review_ref": "fixture-audio",
            "provider": "local",
            "sources": [{"path": "evidence/passage.md", "evidence_ref": "fixture-source"}],
            "artwork": [],
            "audio_sources": [],
        })

    def sign_manifest(self):
        manifest = gate.draft(ROOT, self.package, "pk_local_fixture")
        manifest_path = self.package / "dependency-manifest.json"
        write(manifest_path, manifest)
        approval = {
            "schema": 1,
            "project": "pramaankatha",
            "episode": "pk_local_fixture",
            "decision": "APPROVED_FOR_LOCAL_RENDER",
            "manifest_sha256": gate.sha_file(manifest_path),
            "expires_utc": (self.now + dt.timedelta(hours=1)).isoformat().replace("+00:00", "Z"),
            "approvals": {"script_and_sources": "ok", "rights": "ok", "creative": "ok", "technical": "ok"},
            "provider_authorization": None,
            "release": "SEPARATE_APPROVAL_REQUIRED",
        }
        approval_path = self.package / "readiness-approval.json"
        write(approval_path, approval)
        subprocess.run([str(gate.SSH), "-Y", "sign", "-f", str(self.key), "-n", gate.NAMESPACE,
                        str(approval_path)], check=True, capture_output=True, timeout=15)

    def test_episode_local_missing_stage_blocked(self):
        self.sign_manifest()
        (self.package / "stage.ts").unlink()
        with self.assertRaisesRegex(ValueError, "Missing episode dependencies"):
            gate.read_approved(self.package, "pk_local_fixture", self.trust, self.now)

    def test_episode_local_corrupted_asset_blocked(self):
        self.sign_manifest()
        (self.package / "stage.ts").write_text("export function renderMainakaFrame() { return 1; }\n", encoding="utf-8")
        manifest = gate.read_required(self.package / "dependency-manifest.json")
        local, _, _ = gate.package_dependencies(self.package, "pk_local_fixture")
        discovered = {**local, **gate.global_dependencies(ROOT, gate.runtime_paths(ROOT))}
        with self.assertRaisesRegex(ValueError, "Changed dependency hash or size"):
            gate.dependency_checks(manifest["dependencies"], discovered, [], {}, ROOT.parent)

    def test_episode_local_unauthorized_manifest_change_blocked(self):
        self.sign_manifest()
        m_path = self.package / "dependency-manifest.json"
        m = gate.read_required(m_path)
        m["dependencies"]["episode/script.md"]["bytes"] += 1
        write(m_path, m)
        with self.assertRaisesRegex(ValueError, "Approval receipt no longer matches the manifest"):
            gate.read_approved(self.package, "pk_local_fixture", self.trust, self.now)

    def test_historical_isolation_blocks_unresolved_asset_and_passes_clean_episode(self):
        iso = gate.check_historical_isolation(ROOT, {"episode/stage.ts": self.package / "stage.ts"}, ["productions/pk_local_fixture/stage.ts"])
        self.assertEqual(iso["status"], "PASS")
        self.assertEqual(iso["episode_overlap"], 0)
        self.assertGreater(iso["unresolved_historical_count"], 0)
        # If an episode tries to import a missing/mismatched historical path, block it
        with self.assertRaisesRegex(ValueError, "Episode consumes unresolved historical assets"):
            gate.check_historical_isolation(ROOT, {}, ["renders/daily01_ramayana_hanuman/daily01_ramayana_hanuman_master.mp4"])


if __name__ == "__main__":
    unittest.main()
