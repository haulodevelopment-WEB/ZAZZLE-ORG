<#
.SYNOPSIS
    Syncs the development frontend (frontend/) to Spring Boot's production static directory (src/main/resources/static/).
#>
$ErrorActionPreference = "Stop"
$src = Join-Path $PSScriptRoot "frontend"
$dst = Join-Path $PSScriptRoot "src\main\resources\static"

if (-not (Test-Path $src)) {
    Write-Error "Source directory not found: $src"
}

New-Item -ItemType Directory -Path $dst -Force | Out-Null
robocopy $src $dst /MIR /XF "fonts_list.txt" | Out-Null
if ($LASTEXITCODE -ge 8) {
    Write-Error "robocopy failed with exit code $LASTEXITCODE"
}
$global:LASTEXITCODE = 0
Write-Host "Synced frontend/ -> src/main/resources/static/ successfully."
