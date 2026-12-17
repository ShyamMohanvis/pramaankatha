# PS 5.1 synthetic test for repair_executor_policy.ps1 policy generation logic
# Tests: hashtable -> ConvertTo-Json -> UTF8-no-BOM bytes -> Python parse round-trip
# No live API calls, no file system writes to protected paths.
Set-StrictMode -Version Latest

$callerTokenSha256 = "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"

# --- Build policy hashtable (mirrors repair script) ---
$policy = [ordered]@{
    project                 = "PramaanKatha"
    authorized_operations   = @("text_to_speech")
    approved_voice_ids      = @(
        "pNInz6obpgDQGcFmaJgB",
        "3OUAuH7CeDSQhCCijs1Y",
        "MXGyTMlII0I4BYjpEZts",
        "s6cZdvQJ386399247829",
        "EXAVITQu4vr4xnSDxMaL"
    )
    approved_model_ids      = @("eleven_multilingual_v2", "eleven_v4")
    approved_output_formats = @("mp3_44100_128")
    max_chars_per_request   = 2500
    daily_credit_budget     = 1500
    monthly_credit_budget   = 10000
    concurrency_limit       = 1
    expires_utc             = "2026-12-31T23:59:59Z"
    revoked                 = $false
    caller_token_sha256     = $callerTokenSha256
    script_bindings         = [ordered]@{}
}

$policyJson = $policy | ConvertTo-Json -Depth 10

if ([string]::IsNullOrWhiteSpace($policyJson)) {
    Write-Error "FAIL: ConvertTo-Json produced empty output"; exit 1
}

# --- Encode as UTF-8 bytes WITHOUT BOM ---
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
$policyBytes = $utf8NoBom.GetBytes($policyJson)

# Verify no BOM prefix (0xEF 0xBB 0xBF)
if ($policyBytes.Length -ge 3 -and
    $policyBytes[0] -eq 0xEF -and
    $policyBytes[1] -eq 0xBB -and
    $policyBytes[2] -eq 0xBF) {
    Write-Error "FAIL: BOM found in output bytes"; exit 1
}
Write-Host "PASS: No UTF-8 BOM in output bytes."

# --- Write to temp file and validate with Python ---
$tmpPolicy = [System.IO.Path]::GetTempFileName()
[System.IO.File]::WriteAllBytes($tmpPolicy, $policyBytes)

# Validation script in a temp file — avoids python -c multiline argument issues
$tmpValidator = [System.IO.Path]::GetTempFileName() + ".py"
$validatorCode = @'
import json, sys
path = sys.argv[1]
with open(path, 'r', encoding='utf-8') as f:
    p = json.load(f)
errors = []
for k in ["project","expires_utc","caller_token_sha256"]:
    if not isinstance(p.get(k), str) or not p[k]: errors.append("bad str: " + k)
for k in ["authorized_operations","approved_voice_ids","approved_model_ids","approved_output_formats"]:
    if not isinstance(p.get(k), list) or not p[k]: errors.append("bad list: " + k)
for k in ["max_chars_per_request","daily_credit_budget","monthly_credit_budget","concurrency_limit"]:
    if not isinstance(p.get(k), int) or p[k] <= 0: errors.append("bad int: " + k)
if "revoked" not in p: errors.append("missing: revoked")
if p.get("revoked") is True: errors.append("revoked=true")
if "script_bindings" not in p: errors.append("missing: script_bindings")
if p.get("daily_credit_budget") != 1500: errors.append("daily_credit_budget != 1500")
if p.get("monthly_credit_budget") != 10000: errors.append("monthly_credit_budget != 10000")
if p.get("expires_utc") != "2026-12-31T23:59:59Z": errors.append("expires_utc wrong")
if errors:
    print("INVALID:" + "; ".join(errors))
    sys.exit(1)
print("VALID")
'@

$utf8NoBom.GetString($utf8NoBom.GetBytes($validatorCode)) | Out-Null  # sanity
[System.IO.File]::WriteAllText($tmpValidator, $validatorCode, $utf8NoBom)

try {
    $result = & python $tmpValidator $tmpPolicy 2>&1
    $resultStr = ($result | Out-String).Trim()
    if ($resultStr -ne "VALID") {
        Write-Error "FAIL: Policy validation returned: $resultStr"; exit 1
    }
    Write-Host "PASS: Python parse round-trip: $resultStr"
} finally {
    Remove-Item $tmpPolicy, $tmpValidator -Force -ErrorAction SilentlyContinue
}

# --- PowerShell-side assertions ---
$parsed = $policyJson | ConvertFrom-Json

if ($parsed.revoked -ne $false) {
    Write-Error "FAIL: revoked is not false"; exit 1
}
Write-Host "PASS: revoked=false"

if ($parsed.daily_credit_budget -ne 1500) {
    Write-Error "FAIL: daily_credit_budget != 1500 (got $($parsed.daily_credit_budget))"; exit 1
}
Write-Host "PASS: daily_credit_budget=1500"

if ($parsed.monthly_credit_budget -ne 10000) {
    Write-Error "FAIL: monthly_credit_budget != 10000"; exit 1
}
Write-Host "PASS: monthly_credit_budget=10000"

if ($parsed.caller_token_sha256 -ne $callerTokenSha256) {
    Write-Error "FAIL: caller_token_sha256 mismatch"; exit 1
}
Write-Host "PASS: caller_token_sha256 preserved"

if ($parsed.approved_voice_ids.Count -ne 5) {
    Write-Error "FAIL: expected 5 approved_voice_ids, got $($parsed.approved_voice_ids.Count)"; exit 1
}
Write-Host "PASS: approved_voice_ids count=5"

Write-Host ""
Write-Host "ALL SYNTHETIC TESTS PASSED" -ForegroundColor Green
Write-Host "JSON length: $($policyJson.Length) chars | Bytes: $($policyBytes.Length) | No BOM confirmed"
