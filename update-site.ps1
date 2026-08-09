# Intelligence Scope - apply an update zip
#
# Put this file and update-site.bat inside your my-site folder.
# Then, whenever you get a new zip, just double-click update-site.bat.

$ErrorActionPreference = "Stop"

function Fail($msg) {
    Write-Host ""
    Write-Host "STOPPED: $msg" -ForegroundColor Red
    Write-Host ""
    exit 1
}

$site = $PSScriptRoot
Write-Host ""
Write-Host "Intelligence Scope updater" -ForegroundColor Cyan
Write-Host "Site folder: $site"
Write-Host ""

if (-not (Test-Path (Join-Path $site "package.json"))) {
    Fail "this file is not inside your my-site folder. Move update-site.bat and update-site.ps1 into C:\Users\parsa\Documents\my-site and try again."
}

# --- find the newest zip in Downloads -------------------------------------
$downloads = Join-Path $env:USERPROFILE "Downloads"
$zip = Get-ChildItem -Path (Join-Path $downloads "intelligence-scope*.zip") -ErrorAction SilentlyContinue |
       Sort-Object LastWriteTime -Descending |
       Select-Object -First 1

if (-not $zip) {
    Fail "no intelligence-scope zip found in $downloads. Download it first, then run this again."
}

Write-Host "Found: $($zip.Name)   ($($zip.LastWriteTime))"

# --- unpack ----------------------------------------------------------------
$tmp = Join-Path $env:TEMP "is-update"
if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }

try {
    Unblock-File -Path $zip.FullName -ErrorAction SilentlyContinue
    Expand-Archive -LiteralPath $zip.FullName -DestinationPath $tmp -Force
} catch {
    Fail "could not unzip the file. It may still be downloading, or it downloaded incompletely. Try downloading it again."
}

$cfg = Get-ChildItem -Path $tmp -Recurse -Filter "astro.config.mjs" -ErrorAction SilentlyContinue |
       Select-Object -First 1

if (-not $cfg) {
    Fail "the zip did not contain a site. Check you downloaded the right file."
}

# --- copy in ---------------------------------------------------------------
Write-Host "Copying files in..."
Copy-Item -Path (Join-Path $cfg.Directory.FullName "*") -Destination $site -Recurse -Force
Remove-Item $tmp -Recurse -Force

# --- report ----------------------------------------------------------------
Write-Host ""
Write-Host "Done." -ForegroundColor Green
Write-Host ""

$counts = @(
    @{ Label = "Explainers"; Path = "src\pages\articles" },
    @{ Label = "News";       Path = "src\pages\news" },
    @{ Label = "Best AI";    Path = "src\pages\best" }
)
foreach ($c in $counts) {
    $p = Join-Path $site $c.Path
    if (Test-Path $p) {
        $n = (Get-ChildItem $p -Filter *.md -ErrorAction SilentlyContinue).Count
        Write-Host ("  {0,-12} {1} articles" -f $c.Label, $n)
    }
}

Write-Host ""
Write-Host "Next:" -ForegroundColor Cyan
Write-Host "  1. In VS Code, run:  npm run dev -- --force"
Write-Host "  2. Check localhost:4321"
Write-Host "  3. Then publish:     git add -A    git commit -m ""Update""    git push"
Write-Host ""
