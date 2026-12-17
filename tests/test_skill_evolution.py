import json
from pathlib import Path
import tempfile
import unittest

from tools.pramaankatha_learning import record, retrieve, tree_hash
from tools.skill_evolution import FILES, LOCK, PROTECTED, apply_reviewed, package, sha, stage


class SkillEvolutionTests(unittest.TestCase):
    name = "pramaankatha-visual-qa"

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        for agent in (".agents", ".claude"):
            for rel in FILES:
                self.write(f"{agent}/skills/{self.name}/{rel}", b"Existing instructions\n")
        for rel in PROTECTED:
            self.write(rel, b"Protected")
        self.original = tree_hash(self.root, self.name)
        self.write(LOCK, json.dumps({"versions": {self.name: self.original}}).encode())
        self.write("evidence.txt", b"fixture evidence")
        self.proposal = self.root / "proposal.json"
        self.review = self.root / "review.json"
        self.draft = stage(self.root, self.name, {f: "Check rendered attachments." for f in FILES},
                           ["evidence.txt"], {"positive": "attached", "negative": "detached", "holdout": "clothing"},
                           self.proposal)
        self.approve()

    def write(self, rel, data):
        path = self.root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)

    def approve(self, decision="APPROVED"):
        self.review.write_text(json.dumps({"decision": decision, "proposal_sha256": sha(self.proposal.read_bytes()),
                                           "owner_approval_reference": "isolated-test"}))

    def apply(self, verify=lambda root, journal: {"fixture": "PASS"}):
        return apply_reviewed(self.root, self.proposal, self.review, verify)

    def test_stage_is_read_only_for_canonical_mirrors_and_lock(self):
        self.assertNotEqual(self.original, self.draft["candidate"])
        self.assertEqual(tree_hash(self.root, self.name), self.original)
        self.assertEqual(json.loads((self.root / LOCK).read_bytes())["versions"][self.name], self.original)
        self.assertEqual(package(self.root, self.name)["SKILL.md"], b"Existing instructions\n")

    def test_rejected_or_changed_proposal_cannot_apply(self):
        self.approve("REJECTED")
        with self.assertRaises(PermissionError):
            self.apply()
        self.approve()
        self.proposal.write_bytes(self.proposal.read_bytes() + b" ")
        with self.assertRaises(PermissionError):
            self.apply()
        self.assertEqual(tree_hash(self.root, self.name), self.original)

    def test_changed_evidence_refuses_install(self):
        self.write("evidence.txt", b"modified")
        with self.assertRaisesRegex(ValueError, "Evidence changed"):
            self.apply()

    def test_version_drift_refuses_install(self):
        for agent in (".agents", ".claude"):
            self.write(f"{agent}/skills/{self.name}/SKILL.md", b"Unrelated edit")
        with self.assertRaisesRegex(ValueError, "preimage is stale"):
            self.apply()
        self.assertEqual(package(self.root, self.name)["SKILL.md"], b"Unrelated edit")

    def test_success_updates_canonical_lock_mirror_and_preserves_history(self):
        row = {"incident": sha(b"old lesson"), "candidate": sha(b"old text"), "session": sha(b"old session"),
               "evidence": sha(b"source"), "category": "visual", "skill": self.name, "context": "canvas:daily-four",
               "defect": "attachment", "check": "Use a grip anchor."}
        for state in ("PROPOSED", "VALIDATED"):
            record(self.root, dict(row, status=state))
        query = {k: row[k] for k in ("category", "skill", "context", "defect")}
        self.assertEqual(len(retrieve(self.root, **query)["checks"]), 1)
        result = self.apply()
        self.assertEqual(result["status"], "APPLIED")
        self.assertEqual(result["historical_lessons_requiring_revalidation"], [1, 2])
        self.assertEqual(tree_hash(self.root, self.name), self.draft["candidate"])
        self.assertEqual(json.loads((self.root / LOCK).read_bytes())["versions"][self.name], self.draft["candidate"])
        self.assertIn(b"Check rendered attachments.", package(self.root, self.name)["SKILL.md"])
        self.assertEqual(retrieve(self.root, **query)["checks"], [])
        newer = dict(row, incident=sha(b"new version"), candidate=sha(b"revalidated"), session=sha(b"new session"))
        for state in ("PROPOSED", "VALIDATED"):
            record(self.root, dict(newer, status=state))
        self.assertEqual(len(retrieve(self.root, **query)["checks"]), 1)
        self.assertEqual(retrieve(self.root, **dict(query, context="three:shiva-film"))["checks"], [])

    def test_failed_verification_restores_every_preimage(self):
        before = (self.root / LOCK).read_bytes()

        def failed(root, journal):
            raise ValueError("fixture regression")

        with self.assertRaisesRegex(ValueError, "fixture regression"):
            self.apply(failed)
        self.assertEqual(tree_hash(self.root, self.name), self.original)
        self.assertEqual(package(self.root, self.name)["SKILL.md"], b"Existing instructions\n")
        self.assertEqual((self.root / LOCK).read_bytes(), before)
        journal = next((self.root / "review/cross-agent/skill-evolution/history").iterdir())
        self.assertEqual(json.loads((journal / "result.json").read_bytes())["status"], "ROLLED_BACK")
