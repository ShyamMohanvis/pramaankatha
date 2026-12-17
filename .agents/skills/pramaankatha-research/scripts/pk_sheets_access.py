"""PramaanKatha-only Sheets reader and one-time Windows OAuth enrollment."""
import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, build_opener, HTTPRedirectHandler
from uuid import uuid4

from validate_learning import WORKBOOK as ANALYTICS


CONFIG = json.loads((Path(__file__).resolve().parents[1] / "brand.json").read_text(encoding="utf-8"))
STORY = CONFIG["spreadsheet_id"]
SCOPE = "https://www.googleapis.com/auth/spreadsheets.readonly"
TOKEN_URL = "https://oauth2.googleapis.com/token"
PRIVATE = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "PramaanKatha" / "Research"
READER = PRIVATE / "google-sheets-reader.dpapi"
PERSONAL = PRIVATE / "google-sheets-personal-candidate.dpapi"
PREVIOUS = PRIVATE / "google-sheets-previous.dpapi"
PERSONAL_PROJECT = "pramaankatha-intelligence"


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def call(url, *, body=None, bearer=None, operation):
    headers = {"Accept": "application/json"}
    if bearer:
        headers["Authorization"] = "Bearer " + bearer
    if body:
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    try:
        with build_opener(NoRedirect()).open(Request(url, data=body, headers=headers), timeout=25) as response:
            return json.loads(response.read(16 * 1024 * 1024))
    except HTTPError as error:
        raise ValueError(f"{operation} failed (HTTP {error.code})") from None
    except (URLError, TimeoutError):
        raise ValueError(f"{operation} unavailable") from None


def token_request(data):
    return call(TOKEN_URL, body=urlencode(data).encode("ascii"), operation="Google Sheets OAuth exchange")


def only_scope(value):
    if isinstance(value, str):
        value = value.split()
    if not isinstance(value, list) or set(value) != {SCOPE}:
        raise ValueError("The PK Sheets reader requires the exact spreadsheets.readonly scope")


def publisher_helpers():
    # Reuse only the Windows protection and standard loopback PKCE helpers.
    cloud = Path(__file__).resolve().parents[4] / "distribution" / "cloud"
    sys.path.insert(0, str(cloud))
    from enroll_youtube import consent, dpapi
    return consent, dpapi


class ReadRequest:
    def __init__(self, url, token):
        self.url, self.token = url, token

    def execute(self):
        return call(self.url, bearer=self.token, operation="Google Sheets read")


class ReadOnlySheets:
    def __init__(self, token):
        self.token = token

    def values(self):
        return self

    def request(self, workbook, suffix, params):
        if workbook not in (STORY, ANALYTICS):
            raise ValueError("Workbook is outside PK authorization")
        url = f"https://sheets.googleapis.com/v4/spreadsheets/{workbook}{suffix}?{urlencode(params, doseq=True)}"
        return ReadRequest(url, self.token)

    def get(self, *, spreadsheetId, range=None, **params):
        if spreadsheetId != STORY:
            raise ValueError("Only the approved exact-account batch is available for production analytics")
        if range is not None:
            tab, _, cells = range.partition("!")
            if tab.strip("'") not in CONFIG["headers"] or not cells:
                raise ValueError("Unknown Story Intelligence tab")
        suffix = "/values/" + quote(range, safe="") if range else ""
        return self.request(spreadsheetId, suffix, params)

    def batchGet(self, *, spreadsheetId, ranges, **params):
        if spreadsheetId != ANALYTICS or ranges != ["'Instagram_Performance'!A3:V", "'System_Health'!A3:M"]:
            raise ValueError("Unknown production analytics range")
        return self.request(spreadsheetId, "/values:batchGet", params | {"ranges": ranges})


def connect():
    return refresh(READER)


def refresh(credential_path):
    if not credential_path.is_file():
        raise ValueError("No enrolled PramaanKatha read-only Google Sheets credential for unattended refresh")
    _, dpapi = publisher_helpers()
    secret = json.loads(dpapi(credential_path.read_bytes(), decrypt=True))
    only_scope(secret.get("scope"))
    grant = token_request({k: secret[k] for k in ("client_id", "client_secret", "refresh_token")}
                          | {"grant_type": "refresh_token"})
    only_scope(grant.get("scope", secret["scope"]))
    if not grant.get("access_token") or str(grant.get("token_type", "")).lower() != "bearer":
        raise ValueError("Invalid Google Sheets access token response")
    return ReadOnlySheets(grant["access_token"])


def enroll(client_file, project, destination=None):
    destination = destination or READER
    if destination.exists():
        raise ValueError("This PramaanKatha reader credential is already enrolled")
    consent, dpapi = publisher_helpers()
    raw = (dpapi(client_file.read_bytes(), decrypt=True) if client_file.suffix == ".dpapi"
           else client_file.read_bytes())
    client = json.loads(raw.decode("utf-8-sig")).get("installed", {})
    if (client.get("project_id") != project or not project.startswith("pramaankatha-")
            or "publish" in project or not client.get("client_id") or not client.get("client_secret")
            or client.get("token_uri") != TOKEN_URL or client.get("auth_uri") != "https://accounts.google.com/o/oauth2/auth"):
        raise ValueError("Provide the dedicated non-publishing PramaanKatha Desktop OAuth client")
    code, redirect, verifier = consent(client["client_id"], {SCOPE})
    base = {k: client[k] for k in ("client_id", "client_secret")}
    response = token_request(base | {"code": code, "code_verifier": verifier, "redirect_uri": redirect,
                                     "grant_type": "authorization_code"})
    only_scope(response.get("scope"))
    if not response.get("refresh_token") or not response.get("access_token"):
        raise ValueError("Google did not grant offline refresh for the read-only scope")
    api = ReadOnlySheets(response["access_token"])
    marker = api.values().get(spreadsheetId=STORY, range="'Master Dashboard'!B2").execute().get("values")
    if marker != [["PK"]]:
        raise ValueError("Wrong Story Intelligence Brand ID")
    from validate_learning import fetch_account_analytics
    fetch_account_analytics(api)
    secret = dpapi(json.dumps(base | {"scope": SCOPE, "refresh_token": response["refresh_token"]}).encode("utf-8"))
    PRIVATE.mkdir(parents=True, exist_ok=True)
    temp = PRIVATE / f".{uuid4().hex}.tmp"
    try:
        temp.write_bytes(secret)
        temp.rename(destination)
    finally:
        temp.unlink(missing_ok=True)


def verify_personal():
    from pk_sync import fetch, validate
    doc = fetch(require_analytics=True, api=refresh(PERSONAL))
    result = validate(doc)
    if not doc["learning_analytics"]["prior_observations"]:
        raise ValueError("No exact-account PK analytics rows retrieved")
    return result


def activate_personal():
    result = verify_personal()
    if PREVIOUS.exists():
        raise ValueError("A previous credential backup is already present")
    with PREVIOUS.open("xb") as backup:
        backup.write(READER.read_bytes())
    os.replace(PERSONAL, READER)
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--enroll-desktop", type=Path)
    p.add_argument("--project")
    mode = p.add_mutually_exclusive_group()
    mode.add_argument("--stage-personal", type=Path)
    mode.add_argument("--verify-personal", action="store_true")
    mode.add_argument("--activate-personal", action="store_true")
    args = p.parse_args()
    try:
        if args.stage_personal:
            enroll(args.stage_personal, PERSONAL_PROJECT, PERSONAL)
            print(json.dumps({"status":"STAGED", "active_grant_changed":False}))
            return 0
        if args.verify_personal or args.activate_personal:
            result = activate_personal() if args.activate_personal else verify_personal()
            print(json.dumps({"status":"VERIFIED", "active_grant_changed":args.activate_personal, **result}))
            return 0
        if args.enroll_desktop:
            if not args.project:
                p.error("--project is required for enrollment")
            enroll(args.enroll_desktop, args.project)
        from pk_sync import fetch, validate
        doc = fetch(require_analytics=True)
        print(json.dumps({"status": "VERIFIED", "credential": "Windows current-user DPAPI; fresh token exchange",
                          "read_at": datetime.now(timezone.utc).isoformat(), **validate(doc)}))
        return 0
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(json.dumps({"status": "BLOCKED", "reason": str(error)}), file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
