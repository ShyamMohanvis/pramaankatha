# PramaanKatha Sanctioned ElevenLabs Executor

## Architecture

PramaanKatha separates unprivileged coding/agent scripts from ElevenLabs credentials and standing policy:

1. **Workspace Client (`tools/elevenlabs_client.py`)**:
   - Checks verified local cache (`cache/elevenlabs_audio/<sha256>.mp3` + `.meta.json`) first.
   - Submits structured synthesis requests (`project`, `operation`, `production_id`, `text`, `script_sha256`, `voice_id`, `model_id`, `output_format`, `voice_settings`) to `http://127.0.0.1:8789/v1/synthesize`.
   - Fails closed (`EXTERNAL ACTION BLOCKED`) if the executor is unprovisioned, offline, expired, revoked, or denies the request.
2. **Independent Local Executor (`tools/elevenlabs_executor.py` -> `$ExecutorHome\bin\elevenlabs_executor.py`)**:
   - Provisioning copies the runtime into `$ExecutorHome\bin\elevenlabs_executor.py` (read-only for `PramaanKathaTTS`, writable only by `Administrators` and `SYSTEM`) and executes Python in isolated mode (`python -B -I`) from outside the workspace/user profile so agents cannot tamper with the running executor or imported dependencies.
   - Reads `elevenlabs.key` and `policy.json` from `C:\ProgramData\PramaanKatha\elevenlabs-executor` (never returned to callers and redacted from all error strings).
   - Authenticates local `127.0.0.1:8789` requests via `X-Executor-Token` (`caller.token` verified against `policy.json`'s `caller_token_sha256`).
   - Validates `project == "PramaanKatha"`, `operation == "text_to_speech"`, approved `voice_id`, `model_id`, `output_format`, `max_chars_per_request`, `expires_utc`, `revoked == false`, optional `script_bindings`, `concurrency_limit`, and atomic `daily_credit_budget` / `monthly_credit_budget` reservations using model-specific conservative credit rates (`eleven_multilingual_v2`/`eleven_v4`: `1.0` credit/char; Flash/Turbo v2/v2.5: `0.5` credit/char rounded up, default `1.0`).
   - Calls `POST https://api.elevenlabs.io/v1/text-to-speech/{voice_id}` with `xi-api-key` and `_NoRedirectHandler` (3xx redirects blocked).
   - Marks timed-out upstream calls with an `UNCERTAIN_TIMEOUT` lock to prevent duplicate billing on blind retries.
3. **Production Pipeline (`tools/elevenlabs_narration_pipeline.py`)**:
   - Reads `productions/<id>/script.json` without modifying it.
   - Synthesizes or reuses cached shot audio via `SanctionedElevenLabsClient`, converts to 48kHz stereo WAV, validates via `ffprobe`, writes `timing.json` and `narration_manifest.json`, and stages via `tools/stage_narration.py`.
4. **Blocked Routes Preserved**:
   - `scripts/elevenlabs/test_connection.py`, `scripts/elevenlabs/inspect_user_voice.py`, and `scripts/check_quota.py` remain blocked (`EXTERNAL ACTION BLOCKED`).
   - All social publishing, scheduling, OpenSEO, and Openverse external actions remain blocked.

## Owner-Side Windows Provisioning

Run from an **elevated Administrator PowerShell** session (do not pass secrets through agent chat):

```powershell
$key = Read-Host "Enter ElevenLabs API key" -AsSecureString
& "D:\Video maker\reel\scripts\provision_elevenlabs_executor.ps1" `
    -ApiKey $key `
    -DailyCreditBudget <DAILY_CREDITS> `
    -MonthlyCreditBudget <MONTHLY_CREDITS> `
    -ExpiresUtc "2026-12-31T23:59:59Z"
```

### Emergency Revocation

To immediately revoke standing authorization without deleting history:

```powershell
$p = Get-Content "C:\ProgramData\PramaanKatha\elevenlabs-executor\policy.json" -Raw | ConvertFrom-Json
$p.revoked = $true
$p | ConvertTo-Json -Depth 6 | Set-Content "C:\ProgramData\PramaanKatha\elevenlabs-executor\policy.json" -Encoding UTF8
Stop-ScheduledTask -TaskName "PramaanKathaElevenLabsExecutor"
```

### Windows Security Boundary Note

A second process running under the same unrestricted Windows user account is **not** an independent security boundary. Standing live execution requires running `scripts/provision_elevenlabs_executor.ps1` as Administrator so `PramaanKathaTTS` owns the executor task and NTFS ACLs deny read/write access to `elevenlabs.key` and `policy.json` from regular agent/coding sessions.
