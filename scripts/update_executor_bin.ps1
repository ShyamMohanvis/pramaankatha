<#
.SYNOPSIS
Minimal binary update for PramaanKatha ElevenLabs Executor.
Copies updated tools/elevenlabs_executor.py to protected bin directory and restarts the executor.
Preserves: elevenlabs.key, caller.token, policy.json, usage ledger, and cached audio.
Does NOT reprovision service account, alter policy, or request credentials.

USAGE (Run as Administrator):
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Set-Location "D:\Video maker\reel"; .\scripts\update_executor_bin.ps1
#>
[CmdletBinding()]
param(
    [string]$ExecutorHome = "C:\ProgramData\PramaanKatha\elevenlabs-executor",
    [string]$RepoRoot = "D:\Video maker\reel",
    [string]$TaskName = "PramaanKathaElevenLabsExecutor",
    [string]$ServiceAccount = "PramaanKathaTTS"
)

$ErrorActionPreference = "Stop"

# Elevation verification
$principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw "Elevation check failed: this script must be run in an elevated PowerShell session (Run as Administrator)."
}

$sourceBin = Join-Path $RepoRoot "tools\elevenlabs_executor.py"
$protectedBin = Join-Path $ExecutorHome "bin\elevenlabs_executor.py"
$binDir = Split-Path $protectedBin -Parent

if (-not (Test-Path $sourceBin)) {
    throw "Source binary not found at $sourceBin"
}

Write-Host "Updating PramaanKatha ElevenLabs Executor binary..." -ForegroundColor Cyan

# 1. Back up existing binary
if (Test-Path $protectedBin) {
    Copy-Item $protectedBin ($protectedBin + ".bak") -Force
    Write-Host "  [OK] Backed up current binary to elevenlabs_executor.py.bak" -ForegroundColor Green
}

# 2. Stop running task and terminate old process
Write-Host "  Stopping scheduled task $TaskName..."
Stop-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

$netLines = & netstat -ano 2>$null | Select-String ":8789\s"
foreach ($line in $netLines) {
    $pidStr = ($line.Line.Trim() -split '\s+')[-1]
    if ($pidStr -match '^\d+$' -and [int]$pidStr -gt 0) {
        Write-Host "  Stopping old executor process PID $pidStr..."
        Stop-Process -Id ([int]$pidStr) -Force -ErrorAction SilentlyContinue
    }
}
Start-Sleep -Seconds 2

# 3. Copy new binary
Copy-Item $sourceBin $protectedBin -Force
Write-Host "  [OK] Copied updated tools\elevenlabs_executor.py to $protectedBin" -ForegroundColor Green

# 4. Enforce ACLs on bin directory
if (-not (Test-Path $binDir)) {
    New-Item -ItemType Directory -Path $binDir -Force | Out-Null
}
& icacls $binDir /inheritance:r | Out-Null
& icacls $binDir /grant "Administrators:(OI)(CI)F" "SYSTEM:(OI)(CI)F" "${ServiceAccount}:(OI)(CI)R" | Out-Null
Write-Host "  [OK] Re-applied protected ACLs to $binDir" -ForegroundColor Green

# 5. Restart scheduled task
Write-Host "  Restarting scheduled task $TaskName..."
Start-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
Write-Host "  Waiting 5 seconds for executor initialization..."
Start-Sleep -Seconds 5

# 6. Verify listener
$listener = & netstat -ano 2>$null | Select-String ":8789\s.*LISTENING"
if ($listener) {
    Write-Host "  [SUCCESS] ElevenLabs Executor is running and LISTENING on port 8789:" -ForegroundColor Green
    Write-Host ("    " + $listener.Line.Trim()) -ForegroundColor Green
} else {
    Write-Warning "Executor did not bind to port 8789 within 5 seconds. Check Task Scheduler or Windows Event Viewer."
}
