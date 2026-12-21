# Generates site\public (landing page + the quiz itself as a live demo under /play/) and deploys
# it to https://quiz.nck.cz.
#   powershell -ExecutionPolicy Bypass -File site\deploy.ps1           -> generate and deploy
#   powershell -ExecutionPolicy Bypass -File site\deploy.ps1 -DryRun   -> everything except the upload
# Needs `wrangler login` with access to the nck.cz Cloudflare account.
# The demo always uses the images tracked in git (images\ + images.js as committed), never local extras.
param([switch]$DryRun)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$site = $PSScriptRoot
$wrangler = 'wrangler@4.164.0'

Push-Location $root
try {
    # Refuse to publish a demo that differs from the repository (e.g. private images added locally).
    $dirty = git status --porcelain -- index.html config.js images.js images locales
    if ($dirty) { throw "Uncommitted changes in the quiz files; commit or stash them first:`n$($dirty -join "`n")" }

    $public = Join-Path $site 'public'
    if (Test-Path $public) { Remove-Item $public -Recurse -Force }
    New-Item -ItemType Directory -Force (Join-Path $public 'img'), (Join-Path $public 'play') | Out-Null

    Copy-Item (Join-Path $site 'src\*') $public -Recurse
    Copy-Item (Join-Path $root 'docs\screenshots\*.png') (Join-Path $public 'img')

    # The quiz, exactly as tracked in git.
    $play = Join-Path $public 'play'
    foreach ($file in (git ls-files -- index.html config.js images.js images locales)) {
        $dest = Join-Path $play $file
        New-Item -ItemType Directory -Force (Split-Path -Parent $dest) | Out-Null
        Copy-Item -LiteralPath (Join-Path $root $file) $dest
    }

    $count = (Get-ChildItem $public -Recurse -File).Count
    "site: $count files in site\public"

    if ($DryRun) { 'dry run: not deploying'; return }
    npx --yes $wrangler deploy -c (Join-Path $site 'wrangler.jsonc')
    if ($LASTEXITCODE) { throw 'deploy failed' }
} finally {
    Pop-Location
}
