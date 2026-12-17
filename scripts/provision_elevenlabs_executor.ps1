<#
.SYNOPSIS
Owner-elevated provisioning script for the isolated PramaanKatha ElevenLabs executor on Windows.

.DESCRIPTION
Run from an elevated Administrator PowerShell session as the machine owner.
Creates a dedicated local service account (PramaanKathaTTS), locks C:\ProgramData\PramaanKatha\elevenlabs-executor
with NTFS ACLs so normal interactive coding/agent accounts cannot read elevenlabs.key or modify policy.json,
writes policy.json from owner-supplied budget/expiry parameters, stores the ElevenLabs API key outside the
workspace, and registers the scheduled task PramaanKathaElevenLabsExecutor.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [SecureString]$ApiKey,

    [Parameter(Mandatory = $true)]
    [int]$DailyCreditBudget,

    [Parameter(Mandatory = $true)]
    [int]$MonthlyCreditBudget,

    [Parameter(Mandatory = $true)]
    [string]$ExpiresUtc,

    [int]$MaxCharsPerRequest = 2500,
    [int]$ConcurrencyLimit = 1,
    [string]$ExecutorHome = "C:\ProgramData\PramaanKatha\elevenlabs-executor",
    [string]$ServiceAccount = "PramaanKathaTTS",
    [string]$RepoRoot = "D:\Video maker\reel"
)

$ErrorActionPreference = "Stop"

$principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw "Run this provisioning script from an elevated Administrator PowerShell session."
}

if ($DailyCreditBudget -le 0 -or $MonthlyCreditBudget -le 0) {
    throw "DailyCreditBudget and MonthlyCreditBudget must be positive integers."
}

$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($ApiKey)
try {
    $plainKey = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
} finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
}
if ([string]::IsNullOrWhiteSpace($plainKey)) {
    throw "ApiKey must not be empty."
}

# 1. Create dedicated local account with a random high-entropy password (service logon only)
$rng = New-Object System.Security.Cryptography.RNGCryptoServiceProvider
$bytes = New-Object byte[] 32
$rng.GetBytes($bytes)
$svcPasswordPlain = [Convert]::ToBase64String($bytes) + "!Aa1"
$svcPassword = ConvertTo-SecureString $svcPasswordPlain -AsPlainText -Force

if (-not (Get-LocalUser -Name $ServiceAccount -ErrorAction SilentlyContinue)) {
    New-LocalUser -Name $ServiceAccount `
        -Password $svcPassword `
        -FullName "PramaanKatha Isolated ElevenLabs Executor" `
        -Description "PramaanKatha TTS Executor" `
        -PasswordNeverExpires `
        -UserMayNotChangePassword | Out-Null
} else {
    Set-LocalUser -Name $ServiceAccount -Password $svcPassword | Out-Null
}

# 2. Create external executor directory and lock NTFS ACLs
New-Item -ItemType Directory -Path $ExecutorHome -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $ExecutorHome "cache") -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $ExecutorHome "bin") -Force | Out-Null

# Remove inherited permissions; grant only Administrators, SYSTEM, and PramaanKathaTTS
icacls $ExecutorHome /inheritance:r | Out-Null
icacls $ExecutorHome /grant "Administrators:(OI)(CI)F" "SYSTEM:(OI)(CI)F" "${ServiceAccount}:(OI)(CI)M" | Out-Null

# Copy executor runtime out of the agent-writable workspace and lock it read-only for service account
$sourceExecutor = Join-Path $RepoRoot "tools\elevenlabs_executor.py"
$protectedExecutor = Join-Path $ExecutorHome "bin\elevenlabs_executor.py"
Copy-Item -Path $sourceExecutor -Destination $protectedExecutor -Force
$binDir = Join-Path $ExecutorHome "bin"
icacls $binDir /inheritance:r | Out-Null
icacls $binDir /grant "Administrators:(OI)(CI)F" "SYSTEM:(OI)(CI)F" "${ServiceAccount}:(OI)(CI)R" | Out-Null

# Generate local caller authentication token (readable by current owner/caller, writable only by Admins/SYSTEM)
$tokBytes = New-Object byte[] 32
$rng.GetBytes($tokBytes)
$callerTokenPlain = [Convert]::ToBase64String($tokBytes)
$callerTokenPath = Join-Path $ExecutorHome "caller.token"
[System.IO.File]::WriteAllText($callerTokenPath, $callerTokenPlain, [System.Text.Encoding]::UTF8)
$sha256 = [System.Security.Cryptography.SHA256]::Create()
$callerTokenHash = ([BitConverter]::ToString($sha256.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($callerTokenPlain))) -replace "-", "").ToLowerInvariant()
$currentUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
icacls $callerTokenPath /inheritance:r | Out-Null
icacls $callerTokenPath /grant "Administrators:F" "SYSTEM:F" "${ServiceAccount}:R" "${currentUser}:R" | Out-Null

# Read-only restriction for service account on policy and key; Admins retain full control
$keyPath = Join-Path $ExecutorHome "elevenlabs.key"
$policyPath = Join-Path $ExecutorHome "policy.json"

[System.IO.File]::WriteAllText($keyPath, $plainKey.Trim(), [System.Text.UTF8Encoding]::new($false))

$policy = [ordered]@{
    project = "PramaanKatha"
    authorized_operations = @("text_to_speech")
    approved_voice_ids = @(
        "czQ9pLzjRaF61EAYjcPC",
        "pNInz6obpgDQGcFmaJgB",
        "3OUAuH7CeDSQhCCijs1Y",
        "MXGyTMlII0I4BYjpEZts",
        "s6cZdvQJ386399247829",
        "EXAVITQu4vr4xnSDxMaL"
    )
    approved_model_ids = @(
        "eleven_multilingual_v2",
        "eleven_v4"
    )
    approved_output_formats = @("mp3_44100_128")
    max_chars_per_request = $MaxCharsPerRequest
    daily_credit_budget = $DailyCreditBudget
    monthly_credit_budget = $MonthlyCreditBudget
    concurrency_limit = $ConcurrencyLimit
    expires_utc = $ExpiresUtc
    revoked = $false
    caller_token_sha256 = $callerTokenHash
    script_bindings = @{}
}
$policyJson = $policy | ConvertTo-Json -Depth 6
[System.IO.File]::WriteAllText($policyPath, $policyJson, [System.Text.Encoding]::UTF8)

icacls $keyPath /inheritance:r | Out-Null
icacls $keyPath /grant "Administrators:F" "SYSTEM:F" "${ServiceAccount}:R" | Out-Null

icacls $policyPath /inheritance:r | Out-Null
icacls $policyPath /grant "Administrators:F" "SYSTEM:F" "${ServiceAccount}:R" | Out-Null

# 3. Verify Python interpreter is outside agent/user-writable paths and register task in isolated mode (-B -I)
$pythonExe = (Get-Command python).Source
$resolvedPy = (Resolve-Path $pythonExe).Path
if ($resolvedPy.StartsWith($RepoRoot, [System.StringComparison]::OrdinalIgnoreCase) -or
    $resolvedPy.StartsWith($env:USERPROFILE, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "Refusing to run elevated executor using user/workspace Python interpreter: $resolvedPy"
}
$action = New-ScheduledTaskAction -Execute $resolvedPy -Argument "-B -I `"$protectedExecutor`" --serve --home `"$ExecutorHome`""
$trigger = New-ScheduledTaskTrigger -AtStartup
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1)

Register-ScheduledTask -TaskName "PramaanKathaElevenLabsExecutor" `
    -Action $action `
    -Trigger $trigger `
    -Settings $settings `
    -User $ServiceAccount `
    -Password $svcPasswordPlain `
    -RunLevel Limited `
    -Force | Out-Null

Start-ScheduledTask -TaskName "PramaanKathaElevenLabsExecutor"
Write-Host "Provisioned PramaanKathaElevenLabsExecutor at $ExecutorHome under account $ServiceAccount."
