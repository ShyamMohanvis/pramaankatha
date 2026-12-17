<#
.SYNOPSIS
Sign an episode's readiness-approval.json as pramaankatha-owner (non-admin).
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Episode,
    [string]$KeyPath = (Join-Path $env:USERPROFILE ".ssh\pramaankatha_owner_ed25519")
)

$ErrorActionPreference = "Stop"
$reelRoot = Split-Path -Parent $PSScriptRoot
$approval = Join-Path $reelRoot "productions\$Episode\readiness-approval.json"
$manifest = Join-Path $reelRoot "productions\$Episode\dependency-manifest.json"
$sshKeygen = "C:\Windows\System32\OpenSSH\ssh-keygen.exe"

if (-not (Test-Path -LiteralPath $manifest)) { throw "Missing manifest: $manifest" }
if (-not (Test-Path -LiteralPath $approval)) { throw "Missing approval: $approval" }
if (-not (Test-Path -LiteralPath $KeyPath)) { throw "Missing owner private key: $KeyPath" }

# Update manifest_sha256 in readiness-approval.json only if it matches or prompt mismatch
$manifestHash = (Get-FileHash -LiteralPath $manifest -Algorithm SHA256).Hash.ToLowerInvariant()
$approvalObj = Get-Content -LiteralPath $approval -Raw | ConvertFrom-Json
if ($approvalObj.manifest_sha256 -ne $manifestHash) {
    throw "readiness-approval.json manifest_sha256 ($($approvalObj.manifest_sha256)) does not match $manifest ($manifestHash). Re-generate approval receipt first."
}

& $sshKeygen -Y sign -f $KeyPath -n pramaankatha-readiness-v1 $approval
if ($LASTEXITCODE -ne 0) { throw "ssh-keygen -Y sign failed." }

Write-Host "SIGNED: $approval.sig"
