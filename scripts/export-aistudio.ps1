# Creates greencorridor-aistudio-export.zip (source only, no node_modules/dist)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectRoot = Split-Path -Parent $root
$zipPath = Join-Path $projectRoot "greencorridor-aistudio-export.zip"
$staging = Join-Path $env:TEMP "greencorridor-aistudio-export"

if (Test-Path $staging) { Remove-Item $staging -Recurse -Force }
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

New-Item -ItemType Directory -Path $staging | Out-Null

$items = @(
  "src", "public", "scripts", "index.html", "package.json", "package-lock.json",
  "vite.config.js", "README.md", "AI_STUDIO_IMPORT.md", ".env.example", ".gitignore", ".oxlintrc.json"
)

foreach ($item in $items) {
  $src = Join-Path $projectRoot $item
  if (Test-Path $src) {
    Copy-Item $src (Join-Path $staging $item) -Recurse -Force
  }
}

Compress-Archive -Path (Join-Path $staging "*") -DestinationPath $zipPath -Force
Remove-Item $staging -Recurse -Force

Write-Host "Created: $zipPath"
