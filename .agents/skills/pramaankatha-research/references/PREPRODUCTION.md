# Pre-production intelligence

Run this workflow in the PramaanKatha workspace before proposing a new script,
idea, story, Reel or video. Codex uses AGENTS.md, Claude Code imports that file,
and Antigravity uses the always-on PramaanKatha rule. All three use the same
commands. A request to inspect or revise an existing cut without new creative
selection continues through the existing revision workflow.

1. Run the preflight with the owner's request. Save each attempt under a new
   private path in `.pk-workflow/`.

   ```powershell
   $gate = '.agents/skills/pramaankatha-research/scripts/pk_intelligence.py'
   python -B $gate preflight --request 'give me a new script' --snapshot-out '.pk-workflow/preflight/<run>/sources.json'
   ```

2. The default read exchanges a dedicated Windows DPAPI-protected PK credential
   for a fresh read-only access token. If it is unavailable,
   use an already authorized Sheets connector or browser. Discover the actual
   tabs, read the canonical research header/data rows, verify B2 is PK and
   retain only @pramaankatha analytics from Instagram_Performance and its
   System_Health record. Store a fresh private capture in the existing
   `pk_sync.py` snapshot schema with `learning_analytics` shaped by
   `validate_learning.shape_account_analytics`. Use the actual retrieval times,
   stable media IDs as strings, and Unix seconds for numeric source timestamps.
   The `--input` option validates the captured snapshot and its freshness.
   Historical exports require the same checks and are identified as cached.
3. If preflight exits with BLOCKED, report the specific retrieval, freshness or
   evidence problem. An explicitly requested creative experiment can authorize
   with missing evidence and a visible label. For normal preflight, the
   outcome SELECTION_REQUIRED means source checks passed. Review verified
   competitor rows, learning, actual analytics and candidates. Use matched
   windows for comparisons. Describe missing metrics and unknown cohort or
   entire-video timing rather than inferring them from the caption or ranking.
4. Check for covered stories in the Script Library, production folders and
   distribution ledger. Verify the selected story's primary passage. Record
   `idea_id`, `selection_rationale`, `duration_seconds`, `duration_rationale`,
   `creative_hypothesis`, `scripture_locator`, `scripture_url` and arrays
   `performance_ids`, `learning_ids`, and `competitor_ids` in a decision JSON.
   An empty evidence array is appropriate when those verified references do
   not exist. Duration is a story-specific estimate before recording.
5. Run `authorize --request <original> --input <sources.json> --decision
   <decision.json> --receipt <intelligence.json>`. Then run `verify --request
   <original> --input <sources.json> --receipt <intelligence.json>` before
   drafting. Both commands must return PASS. The checksum detects changes to
   the source or evidence files. The authorized retrieval path establishes
   provenance. Model output alone supplies neither.
6. Put the compact summary before the script. Include both reads, research
   date, analytics freshness, selected opportunity, competitor evidence or
   gap, owned learning, duration rationale, hypothesis and verified scripture.
   Use the approved Bharata cadence. Only a Ready idea with explicit approval
   can be claimed for production. Pass the receipt as `--intelligence` to the
   existing ledger's claim command. Retain the files when transferring agents.
   If the receipt ages out before scripting, fetch a new snapshot and use the
   ledger's `refresh-intelligence` command for the same active idea and owner.
   Use new private paths so prior evidence remains available.

For unattended access, use the dedicated research-reader project. A Desktop
OAuth client can be enrolled through `pk_sheets_access.py --enroll-desktop
<encrypted-client.dpapi> --project pramaankatha-research-reader`. The owner must grant
Google consent. The reader checks both workbook identities, restricts analytics
to the two required ranges and the exact account, and encrypts the refresh
credential to the Windows user. Running `pk_sheets_access.py` again verifies a
new token exchange and both workbook reads without opening a browser. There is
no local write permission in this credential.

For a long-lived replacement, use Google's
[Personal mode setup](https://console.cloud.google.com/auth/overview/personal)
under the same workbook-owning account. Select a dedicated Desktop client
in project `pramaankatha-intelligence`. The account owner reviews Google's
terms and the read-only grant. Use `--stage-personal <private-client-file>`
to enroll a separate encrypted candidate. From a separate terminal, run
`pk_sheets_access.py --verify-personal`. After it passes, run
`pk_sheets_access.py --activate-personal`. Activation verifies again,
saves an encrypted backup and atomically selects the candidate. Existing
External projects cannot be converted to Personal mode.

For analytics enrichment run `pk_media_metadata.py` using the existing approved
read-only Cloudflare profile. The private projection carries Meta's actual
publication timestamps. Durations require an exact media ID or permalink and
a checksum-matched local master probed with FFprobe. A missing or ambiguous
match stays null. The source analytics and publication records are preserved.
Historical observations are assigned to the nearest 24, 48, 72 or 168-hour
window only within ±2 hours of a verified publication timestamp. The report
retains the actual age and picks one observation per Reel and window. Metric
medians require at least three distinct Reels with a verified duration in the
same window and duration band. Missing counts, durations and timestamps
remain missing. These are descriptive comparisons.

Before *production*, run `pk_qualify.py qualify` with the preflight receipt and
the seven evidence-backed checks. Return the qualification to the owner while
the idea remains Research. After the owner sets the exact row to Ready, fetch a
fresh snapshot and receipt and run `verify-ready` with the explicit approval
reference. The production ledger checks that same qualification and the Ready
row when claiming. Qualification cannot publish, spend or change the sheet.

If a nested Windows Codex session cannot spawn a shell, run the same gate
from the working host using `pk_codex.py --request <original>`. It runs local
preflight first, then requires the selected idea's valid `--receipt` and
the matching `--input` snapshot before invoking the supported read-only Codex
CLI. It passes a compact verified summary without credentials. The CLI and
its sandbox stay enabled.
