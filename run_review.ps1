$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$reviewRoot = Join-Path $projectRoot 'review_data'
New-Item -ItemType Directory -Path $reviewRoot -Force | Out-Null

$reviewDb = Join-Path $reviewRoot 'garantias_revisao.json'
if (-not (Test-Path -LiteralPath $reviewDb)) {
  Copy-Item -LiteralPath (Join-Path $projectRoot 'server/db/borgwarner_garantias.json') -Destination $reviewDb
}

$uploadRoot = Join-Path $reviewRoot 'uploads'
New-Item -ItemType Directory -Path $uploadRoot -Force | Out-Null

$env:DB_FILE = $reviewDb
$env:UPLOAD_DIR = $uploadRoot
$env:SKIP_SUPABASE_SYNC = 'true'
$env:JWT_SECRET = [guid]::NewGuid().ToString('N')
$env:LISTEN_HOST = '127.0.0.1'
$env:PORT = '3101'
$env:NODE_ENV = 'development'

Set-Location $projectRoot
Write-Host 'Portal de revisão: http://127.0.0.1:3101/'
Write-Host 'Dados e anexos desta execução ficam em review_data/. Pressione Ctrl+C para encerrar.'
node server/server.js
