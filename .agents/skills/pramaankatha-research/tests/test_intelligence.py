from copy import deepcopy
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import subprocess
import sys
import tempfile
import unittest

from test_sync import sample
from test_validate_learning import receipt

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from pk_intelligence import authorize, report, route, verify_receipt


def fixture(now, idea="PK|a"):
    data = sample()
    data["fetched_at"] = now.isoformat()
    local = now.astimezone(timezone(timedelta(hours=5, minutes=30))).date().isoformat()
    data["tabs"]["Daily Research"].append(["PK|report", local, 25, 25, 0, 0, "", "", "", "Saved"])
    url = "https://example.test/primary"
    data["tabs"]["Trial Reel Ideas"].append([idea, local, "Fixture premise", url, "text", 85, "", "", "", "Ready", "OK"])
    proof = receipt()
    health = proof["analytics"] | {"fetched_at": now.isoformat(), "completed_at": (now - timedelta(hours=1)).isoformat(),
                                  "account": "@pramaankatha", "truncated": False}
    data["learning_analytics"] = {"analytics": health, "prior_observations": proof["prior_observations"]}
    decision = {"idea_id": idea, "duration_seconds": 31, "duration_rationale": "Two moments and one decision.",
                "selection_rationale": "Confirmed source and useful visual question.", "creative_hypothesis": "Faster comprehension.",
                "scripture_locator": "Fixture verse 1", "scripture_url": url, "performance_ids": ["123456781"],
                "learning_ids": [], "competitor_ids": []}
    return data, decision


class IntelligenceTests(unittest.TestCase):
    def setUp(self):
        self.now = datetime.now(timezone.utc)
        self.data, self.decision = fixture(self.now)
        self.request = "give me a new script"

    def test_short_request_routes_and_runs_executable_preflight(self):
        for request in (self.request, "Generate a video", "Give me a viral idea", "Make today's content", "नई स्क्रिप्ट दो"):
            self.assertTrue(route(request), request)
        self.assertFalse(route("Fix the existing video checksum"))
        self.assertTrue(route("Review the previous Reel and then give me a new script"))
        with tempfile.TemporaryDirectory() as folder:
            capture = Path(folder) / "source.json"
            capture.write_text(json.dumps(self.data), encoding="utf-8")
            script = Path(__file__).resolve().parents[1] / "scripts" / "pk_intelligence.py"
            result = subprocess.run([sys.executable, "-B", str(script), "preflight", "--request", self.request,
                                     "--input", str(capture)], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout)
        self.assertEqual(json.loads(result.stdout)["status"], "SELECTION_REQUIRED")

    def test_verifies_selection_and_detects_tampering(self):
        proof = authorize(self.request, self.data, self.decision, self.now)
        self.assertEqual(verify_receipt(proof, self.data, self.now, self.request)["mode"], "intelligence_verified")
        changed = deepcopy(self.data)
        changed["tabs"]["Master Dashboard"][0] = ["fake"]
        with self.assertRaises(ValueError):
            verify_receipt(proof, changed, self.now, self.request)
        with self.assertRaisesRegex(ValueError, "different request"):
            verify_receipt(proof, self.data, self.now, "create a new Reel")

    def test_stale_research_cannot_be_replaced_with_descriptive_analytics(self):
        self.data["tabs"]["Daily Research"][1][1] = "2025-01-01"
        self.assertTrue(report(self.data, self.now)["blockers"])
        with self.assertRaisesRegex(ValueError, "today or yesterday"):
            authorize(self.request, self.data, self.decision, self.now)

    def test_unavailable_and_foreign_analytics_block(self):
        del self.data["learning_analytics"]
        with self.assertRaisesRegex(ValueError, "exact account"):
            authorize(self.request, self.data, self.decision, self.now)
        self.data, _ = fixture(self.now)
        self.data["learning_analytics"]["prior_observations"][0]["account"] = "@another-brand"
        with self.assertRaisesRegex(ValueError, "Foreign"):
            authorize(self.request, self.data, self.decision, self.now)

    def test_explicit_experiment_is_labeled_and_separate(self):
        proof = authorize("give me an experimental script as a creative experiment", {},
                          self.decision | {"performance_ids": []}, self.now)
        self.assertEqual(proof["mode"], "explicit_experiment_missing_current_evidence")
        self.assertTrue(proof["source"]["blockers"])
        with self.assertRaises(ValueError):
            authorize("give me a new script, not a creative experiment", {}, self.decision, self.now)

    def test_cannot_select_story_or_evidence_absent_from_sources(self):
        with self.assertRaisesRegex(ValueError, "verified research candidates"):
            authorize(self.request, self.data, self.decision | {"idea_id": "PK|other"}, self.now)
        with self.assertRaisesRegex(ValueError, "Unknown performance_ids"):
            authorize(self.request, self.data, self.decision | {"performance_ids": ["999999999"]}, self.now)
