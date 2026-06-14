$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$docs = Join-Path $root "docs"

$files = @(
  "quiz.html",
  "quiz-app.js",
  "quiz-data.js",
  "quiz-styles.css"
)

foreach ($file in $files) {
  Copy-Item -LiteralPath (Join-Path $root $file) -Destination (Join-Path $docs $file) -Force
}

Copy-Item -LiteralPath (Join-Path $docs "quiz.html") -Destination (Join-Path $docs "index.html") -Force

Write-Output "Synced quiz assets into docs/ for GitHub Pages."
