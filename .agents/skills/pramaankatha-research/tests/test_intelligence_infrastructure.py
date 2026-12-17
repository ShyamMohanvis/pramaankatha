from copy import deepcopy
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from test_intelligence import fixture
from pk_intelligence import authorize
from pk_codex import launch
from pk_media_metadata import build, observation_windows, verified_duration
from pk_qualify import CHECKS, qualification, verify_ready
from pk_sheets_access import ANALYTICS, STORY, SCOPE, ReadOnlySheets, activate_personal, connect, only_scope


class Infrastructure(unittest.TestCase):
    def test_failed_personal_verification_keeps_working_grant(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            reader, candidate, previous = [root / name for name in ("reader", "candidate", "previous")]
            reader.write_bytes(b"working")
            candidate.write_bytes(b"new")
            with patch.multiple("pk_sheets_access", READER=reader, PERSONAL=candidate, PREVIOUS=previous):
                with patch("pk_sheets_access.verify_personal", side_effect=ValueError("grant invalid")):
                    with self.assertRaisesRegex(ValueError, "grant invalid"):
                        activate_personal()
                self.assertEqual(reader.read_bytes(), b"working")
                self.assertFalse(previous.exists())
                with patch("pk_sheets_access.verify_personal", return_value={"brand":"PK"}):
                    activate_personal()
                self.assertEqual(previous.read_bytes(), b"working")
                self.assertEqual(reader.read_bytes(), b"new")

    def test_windows_require_recorded_ages_and_enough_known_durations(self):
        published = datetime(2026, 12, 1, tzinfo=timezone.utc)
        rows = [{"account":"@pramaankatha","media_product_type":"REELS","insight_status":"collected",
                 "ingested_at":published.timestamp()+25*3600,"dimension":key,"views":i+10}
                for i,key in enumerate(("123456781","123456782","123456783","123456784"))]
        rows.append(rows[0] | {"ingested_at":published.timestamp()+24*3600,"views":5})
        rows.append(rows[2] | {"ingested_at":published.timestamp()+72*3600,"insight_status":"pending"})
        media = {key:{"published_at":published.isoformat(),"duration_seconds":42}
                 for key in ("123456781","123456782","123456783")}
        media["123456784"] = {"published_at":published.isoformat(),"duration_seconds":None}
        result = observation_windows(rows,media)
        self.assertEqual(len(result["24"]["observations"]),4)
        self.assertEqual(result["24"]["duration_band_comparisons"]["30_to_under_60"]["views"],{"n":3,"median":11})
        self.assertFalse(result["72"]["observations"])

    def test_local_duration_discovery_requires_exact_receipt_hash(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            folder = root / "renders" / "episode"
            folder.mkdir(parents=True)
            video = folder / "restored.mp4"
            video.write_bytes(b"verified local source")
            entry = {"production_id":"episode", "video_sha256":hashlib.sha256(video.read_bytes()).hexdigest()}
            with patch("pk_media_metadata.subprocess.check_output", return_value="19.2") as probe:
                self.assertEqual(verified_duration(entry, root), 19.2)
                video.write_bytes(b"different export")
                self.assertIsNone(verified_duration(entry, root))
                self.assertEqual(probe.call_count,1)

    def test_native_launcher_blocks_before_codex_when_source_read_fails(self):
        with patch("pk_codex.fetch", side_effect=ValueError("No reader grant")), patch("pk_codex.subprocess.run") as run:
            with self.assertRaisesRegex(ValueError, "No reader grant"):
                launch("give me a new script")
            run.assert_not_called()

    def test_refresh_exchanges_the_encrypted_cached_grant_without_browser(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "reader.dpapi"
            path.write_bytes(b"encrypted-fixture")
            secret = {"scope": SCOPE, "client_id": "client", "client_secret": "secret", "refresh_token": "refresh"}
            def decrypt(data, *, decrypt):
                self.assertTrue(decrypt)
                self.assertEqual(data, b"encrypted-fixture")
                return json.dumps(secret).encode()
            with patch("pk_sheets_access.READER", path), \
                    patch("pk_sheets_access.publisher_helpers", return_value=(None, decrypt)), \
                    patch("pk_sheets_access.token_request", return_value={"scope":SCOPE,"token_type":"Bearer","access_token":"fixture"}) as token:
                self.assertIsInstance(connect(), ReadOnlySheets)
                self.assertEqual(token.call_args.args[0]["grant_type"], "refresh_token")

    def test_readonly_client_limits_both_workbook_and_tab(self):
        api = ReadOnlySheets("test-only bearer")
        self.assertIn(STORY, api.values().get(spreadsheetId=STORY, range="'Master Dashboard'!B2").url)
        for target, tab in ((STORY, "Other Brand"), (ANALYTICS, "Orders_Redacted"), ("other-id", "Master Dashboard")):
            with self.subTest(target=target), self.assertRaises(ValueError):
                api.values().get(spreadsheetId=target, range=f"'{tab}'!A1")
        with self.assertRaises(ValueError):
            api.values().batchGet(spreadsheetId=ANALYTICS, ranges=["'Orders_Redacted'!A1:Z"])
        only_scope(SCOPE)
        with self.assertRaises(ValueError):
            only_scope([SCOPE, "https://www.googleapis.com/auth/spreadsheets"])

    def test_source_timestamp_and_hash_pending_duration(self):
        with tempfile.TemporaryDirectory() as work:
            root = Path(work)
            master = root / "master.mp4"
            master.write_bytes(b"Synthetic fixture")
            src = {"production_read":True,"source_health":{"status":"healthy"},"fetched_at":"2026-12-02T08:00:00Z",
                   "rows":[{"account":"@pramaankatha","media_product_type":"REELS","dimension":"123456789",
                            "published_at":"2026-11-01T01:00:00+0000","permalink":"https://www.instagram.com/reel/ABCDE/",
                            "ingested_at":1796063487},
                           {"account":"@other","media_product_type":"REELS","dimension":"123456780"},
                           {"account":"@pramaankatha","media_product_type":"REELS","dimension":"123456781","ingested_at":1796063487}]}
            ledger={"entries":[{"account":"@pramaankatha","platform":"instagram_reels","status":"PUBLISHED","ledger_key":"fixture",
                                "verified_url":"https://www.instagram.com/reel/ABCDE/","post_id":"ABCDE","video_file":"master.mp4",
                                "video_sha256":hashlib.sha256(master.read_bytes()).hexdigest()}]}
            with patch("pk_media_metadata.subprocess.check_output", return_value="34.2\n"):
                result = build(src, ledger, root)["media"]
                self.assertEqual(result["123456789"]["duration_seconds"], 34.2)
                self.assertEqual(result["123456789"]["published_at"], "2026-11-01T01:00:00+00:00")
                self.assertIsNone(result["123456781"]["published_at"])
                self.assertNotIn("123456780", result)
                master.write_bytes(b"Modified")
                self.assertIsNone(build(src, ledger, root)["media"]["123456789"]["duration_seconds"])

    def test_owner_status_required_after_qualification(self):
        now = datetime.now(timezone.utc)
        source, decision = fixture(now)
        request = "give me a new script"
        source["tabs"]["Trial Reel Ideas"][1][9] = "Research"
        checks = {key: {"result":"PASS","evidence":"fixture","finding":"fixture"} for key in CHECKS}
        checks["scripture"].update(url=decision["scripture_url"],locator=decision["scripture_locator"])
        checks["adaptive_duration"]["seconds"]=decision["duration_seconds"]
        checks["performance_evidence"]["ids"]=decision["performance_ids"]
        proof = authorize(request,source,decision,now)
        qualified = qualification("PK|a",source,proof,checks)
        with self.assertRaisesRegex(ValueError, "has not set"):
            verify_ready(qualified,source,proof,"Owner approved fixture")
        ready = deepcopy(source)
        ready["tabs"]["Trial Reel Ideas"][1][9] = "Ready"
        new_proof=authorize(request,ready,decision,now)
        with self.assertRaisesRegex(ValueError, "approval reference"):
            verify_ready(qualified,ready,new_proof,"")
        self.assertEqual(verify_ready(qualified,ready,new_proof,"Owner approved fixture")["status"],"READY_VERIFIED")
        checks["asset_availability"]["result"]="FAIL"
        with self.assertRaisesRegex(ValueError, "asset_availability"):
            qualification("PK|a",source,proof,checks)
