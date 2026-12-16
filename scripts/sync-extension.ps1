param(
    [string]$Source = '',
    [string]$Target = ''
)

$ErrorActionPreference = 'Stop'
if (-not $Source) {
    $Source = Join-Path (Split-Path -Parent $PSScriptRoot) '..\yemenyu'
}
if (-not $Target) {
    $Target = Join-Path (Split-Path -Parent $PSScriptRoot) 'yemenyu'
}
$Source = (Resolve-Path -LiteralPath $Source).Path
$Target = [System.IO.Path]::GetFullPath($Target)
if (-not (Test-Path -LiteralPath (Join-Path $Source 'manifest.json'))) {
    throw "manifest.json not found in source extension folder: $Source"
}
if (Test-Path -LiteralPath $Target) {
    Remove-Item -LiteralPath $Target -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $Target | Out-Null
foreach ($item in 'manifest.json', 'background.js', 'README.md', 'content', 'icons', 'rules') {
    $from = Join-Path $Source $item
    if (Test-Path -LiteralPath $from) {
        Copy-Item -LiteralPath $from -Destination (Join-Path $Target $item) -Recurse -Force
    }
}
$version = (Get-Content -LiteralPath (Join-Path $Target 'manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json).version
Write-Host "Synced yemenyu $version -> $Target"
