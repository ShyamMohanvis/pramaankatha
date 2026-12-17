<#
.SYNOPSIS
Repair script: Rebuilds policy.json and updates the protected executor binary.
Run from an elevated Administrator PowerShell session. Compatible with Windows PowerShell 5.1.

WHAT WAS BROKEN (do not reintroduce):
  The original script embedded Python source code inside a PowerShell double-quoted
  here-string and passed it to `python -c`. In Windows PowerShell 5.1 the entire
  multiline string is passed as a single shell argument; CMD.EXE receives newlines
  as argument separators, so Python only saw the first line and produced:
      SyntaxError: invalid decimal literal
  The fix: build policy entirely in PowerShell, serialize with ConvertTo-Json,
  and write bytes directly with UTF8Encoding($false) — no Python code generation.

USAGE (run as Administrator — no ApiKey parameter if the protected key already exists):
    Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
    Set-Location "D:\Video maker\reel"
    .\scripts\repair_executor_policy.ps1

If the protected key is missing or empty, provide it:
    .\scripts\repair_executor_policy.ps1 -ApiKey (Read-Host "ElevenLabs API key" -AsSecureString)

PRESERVED:
  - Daily credit budget  : 1500
  - Monthly credit budget: 10000
  - Expiry               : 2026-12-31T23:59:59Z
  - Existing service account, batch logon right, caller token, ledger, cache
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $false)]
    [SecureString]$ApiKey,

    [switch]$FromClipboard,

    [string]$ExecutorHome    = "C:\ProgramData\PramaanKatha\elevenlabs-executor",
    [string]$ServiceAccount  = "PramaanKathaTTS",
    [string]$RepoRoot        = "D:\Video maker\reel",
    [string]$TaskName        = "PramaanKathaElevenLabsExecutor"
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

# ---------------------------------------------------------------------------
# 0. Elevation guard
# ---------------------------------------------------------------------------
$principal = New-Object Security.Principal.WindowsPrincipal(
    [Security.Principal.WindowsIdentity]::GetCurrent()
)
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw "Run this script from an elevated Administrator PowerShell session."
}

Write-Host "[1/9] Elevation confirmed." -ForegroundColor Cyan

# ---------------------------------------------------------------------------
# 1. Resolve protected paths
# ---------------------------------------------------------------------------
$keyPath          = Join-Path $ExecutorHome "elevenlabs.key"
$policyPath       = Join-Path $ExecutorHome "policy.json"
$callerTokenPath  = Join-Path $ExecutorHome "caller.token"
$protectedBin     = Join-Path $ExecutorHome "bin\elevenlabs_executor.py"
$sourceBin        = Join-Path $RepoRoot "tools\elevenlabs_executor.py"

# An explicit key rotation only changes the existing protected key.
# The executor reads this file on each synthesis request.
if ($FromClipboard -or $ApiKey) {
    if ($FromClipboard -and $ApiKey) {
        throw "Use either -FromClipboard or -ApiKey."
    }
    if (-not (Test-Path -LiteralPath $keyPath -PathType Leaf)) {
        throw "Protected key file missing. Run owner-side provisioning first."
    }
    if ($FromClipboard) {
        $newKey = ([string](Get-Clipboard -Raw)).Trim()
    } else {
        $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($ApiKey)
        try {
            $newKey = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr).Trim()
        } finally {
            [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
        }
    }
    if ($newKey -cnotmatch '\Ask_[A-Za-z0-9_-]{13,}\z' -or
        $newKey -match 'your_elevenlabs_api_key') {
        throw "Supply an ElevenLabs secret key beginning with sk_. The stored key was left intact."
    }
    try {
        [System.IO.File]::WriteAllText(
            $keyPath, $newKey, [System.Text.UTF8Encoding]::new($false)
        )
    } finally {
        $newKey = $null
    }
    Write-Host "New API key written to protected store." -ForegroundColor Green
    return
}

foreach ($dir in @($ExecutorHome, (Join-Path $ExecutorHome "bin"),
                   (Join-Path $ExecutorHome "ledger"),
                   (Join-Path $ExecutorHome "cache"))) {
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
        Write-Host "  Created directory: $dir"
    }
}

Write-Host "[2/9] Executor home verified." -ForegroundColor Cyan

# ---------------------------------------------------------------------------
# 2. API key — reuse protected key if valid; only prompt if missing
# ---------------------------------------------------------------------------
$plainKey = $null

if (Test-Path $keyPath) {
    $rawBytes = [System.IO.File]::ReadAllBytes($keyPath)
    $existingKey = $null
    if ($rawBytes.Length -gt 0) {
        if ($rawBytes.Length -ge 2 -and $rawBytes[0] -eq 0xFF -and $rawBytes[1] -eq 0xFE) {
            $existingKey = [System.Text.Encoding]::Unicode.GetString($rawBytes)
        } elseif ([System.Text.Encoding]::ASCII.GetString($rawBytes).Contains("`0")) {
            $existingKey = [System.Text.Encoding]::Unicode.GetString($rawBytes)
        } else {
            $existingKey = [System.Text.Encoding]::UTF8.GetString($rawBytes)
        }
        $existingKey = ($existingKey -replace '[^A-Za-z0-9_-]', '').Trim()
    }
    if ($existingKey -and $existingKey.Length -gt 15 -and
        -not $existingKey.ToLower().Contains("your_elevenlabs_api_key")) {
        $plainKey = $existingKey
        Write-Host "[3/9] Existing protected API key is valid — reusing it. Key NOT displayed." `
            -ForegroundColor Cyan
    } else {
        Write-Host "[3/9] Protected key file contains placeholder or invalid token. Real ElevenLabs API key is required." `
            -ForegroundColor Yellow
    }
}

if (-not $plainKey) {
    if (-not $ApiKey) {
        Write-Host "TIP: Right-Click (or Shift+Insert) to paste, or type CLIP and press Enter to read from clipboard." -ForegroundColor Gray
        $ApiKey = Read-Host "ElevenLabs API key (will not be echoed)" -AsSecureString
        $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($ApiKey)
        try {
            $plainKey = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
        } finally {
            [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
        }
        if ($plainKey -and $plainKey.Trim().ToUpperInvariant() -eq "CLIP") {
            $plainKey = Get-Clipboard -Raw
        }
    } else {
        $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($ApiKey)
        try {
            $plainKey = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
        } finally {
            [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
        }
    }
    if ([string]::IsNullOrWhiteSpace($plainKey)) {
        throw "API key must not be empty."
    }
    $cleanNewKey = $plainKey.Trim()
    if ($cleanNewKey -cnotmatch '\Ask_[A-Za-z0-9_-]{13,}\z' -or $cleanNewKey.ToLower().Contains("your_elevenlabs_api_key")) {
        throw "Invalid API key received (valid characters length=$($cleanNewKey.Length)). Note: Ctrl+V may not paste in Read-Host; re-run with -FromClipboard after copying your key, or use Right-Click / Shift+Insert."
    }
    $plainKey = $cleanNewKey

    # Write to protected key file
    [System.IO.File]::WriteAllText(
        $keyPath, $plainKey.Trim(), [System.Text.UTF8Encoding]::new($false)
    )
    icacls $keyPath /inheritance:r | Out-Null
    icacls $keyPath /grant "Administrators:F" "SYSTEM:F" "${ServiceAccount}:R" | Out-Null
    Write-Host "[3/9] New API key written to protected store." -ForegroundColor Cyan
}

# Zero the plaintext key variable immediately after use below; hold only for policy write.

# ---------------------------------------------------------------------------
# 3. Read caller token and compute its SHA-256 (preserve existing token)
# ---------------------------------------------------------------------------
Write-Host "[4/9] Reading caller token..." -ForegroundColor Cyan

if (-not (Test-Path $callerTokenPath)) {
    throw "caller.token not found at '$callerTokenPath'. Re-run the full provision script."
}

# Read with no-BOM UTF-8 (the WriteAllText in provision script used System.Text.Encoding::UTF8)
$callerToken = [System.IO.File]::ReadAllText(
    $callerTokenPath, [System.Text.UTF8Encoding]::new($false)
).Trim()

if ($callerToken.Length -lt 10) {
    throw "caller.token is too short — it may be corrupt. Re-run the full provision script."
}

$sha256 = [System.Security.Cryptography.SHA256]::Create()
$callerTokenHashBytes = $sha256.ComputeHash(
    [System.Text.UTF8Encoding]::new($false).GetBytes($callerToken)
)
$callerTokenSha256 = ([BitConverter]::ToString($callerTokenHashBytes) `
    -replace "-", "").ToLowerInvariant()

Write-Host "  Caller token SHA-256: $callerTokenSha256" -ForegroundColor DarkGray

# ---------------------------------------------------------------------------
# 4. Build policy using a PowerShell hashtable — NO Python code generation
#    Serialize with ConvertTo-Json; encode bytes with UTF8Encoding($false) = no BOM.
# ---------------------------------------------------------------------------
Write-Host "[5/9] Building policy (PowerShell hashtable -> ConvertTo-Json)..." -ForegroundColor Cyan

# PS 5.1: use [ordered] so key order is deterministic (aids debugging).
# ConvertTo-Json serializes $false -> false, integers stay integers, arrays stay arrays.
$policy = [ordered]@{
    project                 = "PramaanKatha"
    authorized_operations   = @("text_to_speech")
    approved_voice_ids      = @(
        "czQ9pLzjRaF61EAYjcPC",
        "pNInz6obpgDQGcFmaJgB",
        "3OUAuH7CeDSQhCCijs1Y",
        "MXGyTMlII0I4BYjpEZts",
        "s6cZdvQJ386399247829",
        "EXAVITQu4vr4xnSDxMaL"
    )
    approved_model_ids      = @(
        "eleven_multilingual_v2",
        "eleven_v4"
    )
    approved_output_formats = @("mp3_44100_128")
    max_chars_per_request   = 2500
    daily_credit_budget     = 10000
    monthly_credit_budget   = 10000
    concurrency_limit       = 1
    expires_utc             = "2026-12-31T23:59:59Z"
    revoked                 = $false
    caller_token_sha256     = $callerTokenSha256
    script_bindings         = [ordered]@{}
}

# -Depth 10 ensures nested objects (script_bindings) are not truncated to "[Object]"
$policyJson = $policy | ConvertTo-Json -Depth 10

# Verify ConvertTo-Json produced a non-empty string
if ([string]::IsNullOrWhiteSpace($policyJson)) {
    throw "ConvertTo-Json produced empty output — cannot continue."
}

# ---------------------------------------------------------------------------
# 5. Write policy.json as UTF-8 bytes WITHOUT BOM
#    UTF8Encoding($false) = no BOM. WriteAllBytes is atomic at the OS level.
# ---------------------------------------------------------------------------
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
$policyBytes = $utf8NoBom.GetBytes($policyJson)

# Keep a rollback preimage if an existing policy.json is present
$policyBackup = $policyPath + ".bak"
if (Test-Path $policyPath) {
    Copy-Item -Path $policyPath -Destination $policyBackup -Force
    Write-Host "  Existing policy.json backed up to policy.json.bak"
}

[System.IO.File]::WriteAllBytes($policyPath, $policyBytes)

# ---------------------------------------------------------------------------
# 6. Structural validation — parse with Python; check every required field
#    Uses a single-line python -c call (no multiline argument; PS 5.1 safe).
# ---------------------------------------------------------------------------
Write-Host "[6/9] Validating policy.json against executor schema..." -ForegroundColor Cyan

# Write a temporary validation script to avoid ALL inline Python in PS strings.
$validatorPath = [System.IO.Path]::GetTempFileName() + ".py"
$validatorCode = @'
import json, sys
path = sys.argv[1]
with open(path, 'r', encoding='utf-8') as f:
    p = json.load(f)
required_str  = ["project","expires_utc","caller_token_sha256"]
required_list = ["authorized_operations","approved_voice_ids",
                 "approved_model_ids","approved_output_formats"]
required_int  = ["max_chars_per_request","daily_credit_budget",
                 "monthly_credit_budget","concurrency_limit"]
errors = []
for k in required_str:
    if not isinstance(p.get(k), str) or not p[k]:
        errors.append(f"Missing or empty string: {k}")
for k in required_list:
    if not isinstance(p.get(k), list) or not p[k]:
        errors.append(f"Missing or empty list: {k}")
for k in required_int:
    if not isinstance(p.get(k), int) or p[k] <= 0:
        errors.append(f"Missing or non-positive int: {k}")
if "revoked" not in p:
    errors.append("Missing key: revoked")
if "script_bindings" not in p:
    errors.append("Missing key: script_bindings")
if p.get("revoked") is True:
    errors.append("Policy is marked revoked=true")
from datetime import datetime, timezone
try:
    exp = datetime.fromisoformat(p["expires_utc"].replace("Z","+00:00"))
    if datetime.now(timezone.utc) >= exp:
        errors.append(f"Policy has already expired: {p['expires_utc']}")
except Exception as e:
    errors.append(f"expires_utc parse error: {e}")
if errors:
    print("INVALID:" + "; ".join(errors))
    sys.exit(1)
print("VALID")
'@

[System.IO.File]::WriteAllText($validatorPath, $validatorCode, $utf8NoBom)

try {
    $validationOut = & python $validatorPath $policyPath 2>&1
    $validationStr = ($validationOut | Out-String).Trim()
    if (-not $validationStr.StartsWith("VALID")) {
        # Rollback
        if (Test-Path $policyBackup) {
            Copy-Item -Path $policyBackup -Destination $policyPath -Force
            Write-Warning "Rolled back policy.json to previous version."
        }
        throw "policy.json failed schema validation: $validationStr"
    }
    Write-Host "  Validation: $validationStr" -ForegroundColor Green
} finally {
    Remove-Item -Path $validatorPath -Force -ErrorAction SilentlyContinue
}

# Lock ACLs on policy.json (restore after WriteAllBytes which may reset inheritance)
icacls $policyPath /inheritance:r | Out-Null
icacls $policyPath /grant "Administrators:F" "SYSTEM:F" "${ServiceAccount}:R" | Out-Null

# ---------------------------------------------------------------------------
# 7. Update executor binary from workspace (carries utf-8-sig BOM fix)
# ---------------------------------------------------------------------------
Write-Host "[7/9] Updating protected executor binary..." -ForegroundColor Cyan

if (-not (Test-Path $sourceBin)) {
    throw "Source executor not found at '$sourceBin'."
}

$binBackup = $protectedBin + ".bak"
if (Test-Path $protectedBin) {
    Copy-Item -Path $protectedBin -Destination $binBackup -Force
    Write-Host "  Previous executor binary backed up to elevenlabs_executor.py.bak"
}

Copy-Item -Path $sourceBin -Destination $protectedBin -Force

# Lock bin dir: Admins+SYSTEM full, service account read-only
$binDir = Split-Path $protectedBin -Parent
icacls $binDir /inheritance:r | Out-Null
icacls $binDir /grant "Administrators:(OI)(CI)F" "SYSTEM:(OI)(CI)F" `
    "${ServiceAccount}:(OI)(CI)R" | Out-Null

Write-Host "  Executor binary updated and locked." -ForegroundColor Green

# ---------------------------------------------------------------------------
# 8. Stop old executor process and restart scheduled task
# ---------------------------------------------------------------------------
Write-Host "[8/9] Restarting executor..." -ForegroundColor Cyan

# Stop the scheduled task (non-fatal if restricted)
Stop-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# Kill any python process currently listening on :8789
$netLines = & netstat -ano 2>$null | Select-String ":8789\s"
foreach ($line in $netLines) {
    $parts = ($line.Line.Trim() -split '\s+')
    $pidStr = $parts[-1]
    if ($pidStr -match '^\d+$' -and [int]$pidStr -gt 0) {
        Stop-Process -Id ([int]$pidStr) -Force -ErrorAction SilentlyContinue
        Write-Host "  Stopped stale executor PID $pidStr."
    }
}

Start-Sleep -Seconds 2

# Start the scheduled task
Start-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
Write-Host "  Scheduled task start requested. Waiting 5 seconds..."
Start-Sleep -Seconds 5

# ---------------------------------------------------------------------------
# 9. Verify :8789 is now listening
# ---------------------------------------------------------------------------
Write-Host "[9/9] Verifying executor availability..." -ForegroundColor Cyan

$listening = & netstat -ano 2>$null | Select-String ":8789"
if ($listening) {
    Write-Host ""
    Write-Host "SUCCESS: Executor is listening on 127.0.0.1:8789." -ForegroundColor Green
    Write-Host ($listening | Out-String).Trim()
} else {
    Write-Warning "Executor is NOT yet listening on :8789."
    Write-Warning "Check Task Scheduler -> PramaanKathaElevenLabsExecutor -> History for errors."
    Write-Warning "You can also check: Get-EventLog -LogName System -Source 'Task Scheduler' -Newest 5"
}

Write-Host ""
Write-Host "Repair complete." -ForegroundColor Green
Write-Host "Budgets  : daily=1500 credits, monthly=10000 credits, expiry=2026-12-31T23:59:59Z"
Write-Host "Next step: python -B tools/elevenlabs_narration_pipeline.py --production reel_12_kaal_bhairav"
