<#
.SYNOPSIS
One-time Administrator enrollment of the PramaanKatha owner OpenSSH signer trust store.
Run once in an elevated (Administrator) PowerShell session.
Private keys remain strictly outside the workspace (e.g. $env:USERPROFILE\.ssh\).
#>
[CmdletBinding()]
param(
    [string]$KeyPath = (Join-Path $env:USERPROFILE ".ssh\pramaankatha_owner_ed25519")
)

$ErrorActionPreference = "Stop"

# Verify elevation
$principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw "This script must be run as Administrator to lock ACLs on C:\ProgramData\PramaanKatha."
}

$sshKeygen = "C:\Windows\System32\OpenSSH\ssh-keygen.exe"
if (-not (Test-Path -LiteralPath $sshKeygen)) {
    throw "OpenSSH ssh-keygen.exe not found at $sshKeygen"
}

$sshDir = Split-Path -Parent $KeyPath
if (-not (Test-Path -LiteralPath $sshDir)) {
    New-Item -ItemType Directory -Path $sshDir -Force | Out-Null
}

$pubPath = "$KeyPath.pub"
if (-not (Test-Path -LiteralPath $KeyPath)) {
    Write-Host "Generating new owner Ed25519 keypair at $KeyPath ..."
    & $sshKeygen -t ed25519 -f $KeyPath -C "pramaankatha-owner"
    if ($LASTEXITCODE -ne 0) { throw "ssh-keygen failed." }
} elseif (-not (Test-Path -LiteralPath $pubPath)) {
    throw "Private key exists at $KeyPath but public key $pubPath is missing."
}

$pubLine = (Get-Content -LiteralPath $pubPath -Raw).Trim()
if (-not $pubLine) { throw "Public key $pubPath is empty." }

$trustDir = "C:\ProgramData\PramaanKatha"
$trustFile = Join-Path $trustDir "readiness-allowed-signers"

if (-not (Test-Path -LiteralPath $trustDir)) {
    New-Item -ItemType Directory -Path $trustDir -Force | Out-Null
}

Set-Content -LiteralPath $trustFile -Value "pramaankatha-owner $pubLine`n" -Encoding Ascii -NoNewline

# Lock ownership and ACLs on both directory and file:
# Owner = BUILTIN\Administrators (S-1-5-32-544)
# Write/Modify = ONLY SYSTEM (S-1-5-18) and BUILTIN\Administrators (S-1-5-32-544)
# Read = BUILTIN\Users (S-1-5-32-545) so non-elevated readiness verifier can run ssh-keygen -Y verify
$adminSid = New-Object System.Security.Principal.SecurityIdentifier("S-1-5-32-544")
$systemSid = New-Object System.Security.Principal.SecurityIdentifier("S-1-5-18")
$usersSid = New-Object System.Security.Principal.SecurityIdentifier("S-1-5-32-545")

foreach ($target in @($trustDir, $trustFile)) {
    $isDir = Test-Path -LiteralPath $target -PathType Container
    $acl = Get-Acl -LiteralPath $target
    $acl.SetOwner($adminSid)
    $acl.SetAccessRuleProtection($true, $false)
    foreach ($existing in @($acl.Access)) {
        $null = $acl.RemoveAccessRule($existing)
    }
    if ($isDir) {
        $inh = [System.Security.AccessControl.InheritanceFlags]"ContainerInherit,ObjectInherit"
        $prop = [System.Security.AccessControl.PropagationFlags]::None
        $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($systemSid, "FullControl", $inh, $prop, "Allow")))
        $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($adminSid, "FullControl", $inh, $prop, "Allow")))
        $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($usersSid, "ReadAndExecute", $inh, $prop, "Allow")))
    } else {
        $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($systemSid, "FullControl", "Allow")))
        $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($adminSid, "FullControl", "Allow")))
        $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($usersSid, "ReadAndExecute", "Allow")))
    }
    Set-Acl -LiteralPath $target -AclObject $acl
}

Write-Host "ENROLLED: $trustFile"
Write-Host "Public key: $pubPath"
Write-Host "Private key stays outside workspace at: $KeyPath"
Write-Host "Subsequent episodes do NOT require Administrator privileges."
