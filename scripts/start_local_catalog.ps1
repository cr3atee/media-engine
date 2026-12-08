<############################################################
Start the retained local catalog without seeding or migrations.
Database credentials must be supplied through environment variables.
############################################################>
[CmdletBinding()]
param([switch]$OpenBrowser)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$python = Join-Path $root '.venv\Scripts\python.exe'
$runtime = Join-Path $env:LOCALAPPDATA 'MediaEngine\local-runtime'
$secretFile = Join-Path $runtime 'catalog-auth-secret.dpapi'

function Test-Ready([int]$Port) {
    try {
        $response = Invoke-RestMethod "http://127.0.0.1:$Port/health/ready" -TimeoutSec 10
        return $response.status -eq 'ok' -and $response.service -eq 'mediaengine'
    } catch { return $false }
}

function Assert-Database([string]$Url, [string]$Name) {
    # Validate before launching Docker or writing local state; never log the URL.
    $env:MEDIAENGINE_LOCAL_CHECK_URL = $Url
    $env:MEDIAENGINE_LOCAL_CHECK_NAME = $Name
    try {
        'import os; from sqlalchemy.engine import make_url; u=make_url(os.environ["MEDIAENGINE_LOCAL_CHECK_URL"]); assert u.drivername=="postgresql+asyncpg" and u.host in {"localhost","127.0.0.1"} and u.port==55435 and u.database==os.environ["MEDIAENGINE_LOCAL_CHECK_NAME"], "Only the retained loopback database is allowed"' | & $python -
        if ($LASTEXITCODE -ne 0) { throw 'Invalid local database configuration (details withheld).' }
    } finally {
        Remove-Item Env:MEDIAENGINE_LOCAL_CHECK_URL -ErrorAction SilentlyContinue
        Remove-Item Env:MEDIAENGINE_LOCAL_CHECK_NAME -ErrorAction SilentlyContinue
    }
}

function Start-Api([int]$Port, [string]$Url, [string]$Secret, [string]$Label) {
    if (Test-Ready $Port) {
        Write-Output "$Label already ready on $Port; existing process retained."
        return
    }
    if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) {
        throw "Port $Port is occupied or unhealthy; existing process was not stopped."
    }
    $env:DATABASE_URL = $Url
    $env:AUTH_ACCESS_TOKEN_SECRET = $Secret
    $env:ADMIN_API_ENABLED = 'false'
    $env:ADMIN_API_DOCS_ENABLED = 'false'
    $env:AUTH_PASSWORD_HASH_ITERATIONS = '100000'
    $process = Start-Process -FilePath $python -WorkingDirectory $root -WindowStyle Hidden `
        -ArgumentList @('-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', "$Port") `
        -RedirectStandardOutput (Join-Path $runtime "$Label.stdout.log") `
        -RedirectStandardError (Join-Path $runtime "$Label.stderr.log") -PassThru
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
        if (Test-Ready $Port) { Write-Output "$Label ready on $Port."; return }
        $process.Refresh()
        if ($process.HasExited) { break }
        Start-Sleep -Seconds 1
    }
    throw "$Label did not become ready; inspect local $Label.stderr.log. No database was reseeded."
}

if (-not (Test-Path -LiteralPath $python)) { throw 'Install the existing project environment first.' }
if (-not $env:EPIC25_PRICE_REFRESH_DATABASE_URL -or -not $env:EPIC25_CANDIDATE_REVIEW_DATABASE_URL) {
    throw 'Set EPIC25_PRICE_REFRESH_DATABASE_URL and EPIC25_CANDIDATE_REVIEW_DATABASE_URL locally. No credentials are embedded in this launcher.'
}
Assert-Database $env:EPIC25_PRICE_REFRESH_DATABASE_URL 'epic23_catalog_review_epic25_local_catalog'
Assert-Database $env:EPIC25_CANDIDATE_REVIEW_DATABASE_URL 'epic23_catalog_review_epic25_manual'

$saved = @{}
foreach ($key in @('DATABASE_URL', 'AUTH_ACCESS_TOKEN_SECRET', 'ADMIN_API_ENABLED', 'ADMIN_API_DOCS_ENABLED', 'AUTH_PASSWORD_HASH_ITERATIONS', 'TELEGRAM_DELIVERY_ENABLED', 'TELEGRAM_ALLOW_LIVE_DELIVERY')) {
    $saved[$key] = [Environment]::GetEnvironmentVariable($key, 'Process')
}
try {
    $env:TELEGRAM_DELIVERY_ENABLED = 'false'
    $env:TELEGRAM_ALLOW_LIVE_DELIVERY = 'false'
    $ErrorActionPreference = 'Continue'
    $dockerVersion = & docker info --format '{{.ServerVersion}}' 2>$null
    $ErrorActionPreference = 'Stop'
    if ($LASTEXITCODE -ne 0 -or -not $dockerVersion) {
        $desktop = Join-Path $env:ProgramFiles 'Docker\Docker\Docker Desktop.exe'
        if (-not (Test-Path -LiteralPath $desktop)) { throw 'Docker Desktop is not installed.' }
        Start-Process -FilePath $desktop -WindowStyle Hidden
        $available = $false
        for ($attempt = 0; $attempt -lt 60; $attempt++) {
            Start-Sleep -Seconds 2
            $ErrorActionPreference = 'Continue'
            $dockerVersion = & docker info --format '{{.ServerVersion}}' 2>$null
            $ErrorActionPreference = 'Stop'
            if ($LASTEXITCODE -eq 0 -and $dockerVersion) { $available = $true; break }
        }
        if (-not $available) { throw 'Docker daemon did not become ready; no container was recreated.' }
    }
    $running = & docker inspect --format '{{.State.Running}}' mediaengine-epic25-manual-review
    if ($LASTEXITCODE -ne 0) { throw 'Retained PostgreSQL container is missing; refusing to recreate it.' }
    if ($running -ne 'true') {
        & docker start mediaengine-epic25-manual-review | Out-Null
        if ($LASTEXITCODE -ne 0) { throw 'Retained PostgreSQL container could not start.' }
    }
    $databaseReady = $false
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
        $ErrorActionPreference = 'Continue'
        & docker exec mediaengine-epic25-manual-review pg_isready -U mediaengine -d postgres 2>$null | Out-Null
        $ErrorActionPreference = 'Stop'
        if ($LASTEXITCODE -eq 0) { $databaseReady = $true; break }
        Start-Sleep -Seconds 1
    }
    if (-not $databaseReady) { throw 'Retained PostgreSQL is not ready.' }
    $connection = New-Object Net.Sockets.TcpClient
    try { $connection.Connect('127.0.0.1', 55435) }
    catch { throw 'PostgreSQL container is ready but its Windows port 55435 is unavailable. Restart the retained container; do not recreate it.' }
    finally { $connection.Dispose() }
    New-Item -ItemType Directory -Path $runtime -Force | Out-Null
    if (-not (Test-Path -LiteralPath $secretFile)) {
        if (Test-Ready 8000) { throw 'Running public API has no recoverable signing-key file; refusing to replace its key.' }
        $bytes = New-Object byte[] 48
        $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
        try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
        $secure = ConvertTo-SecureString ([Convert]::ToBase64String($bytes)) -AsPlainText -Force
        [IO.File]::WriteAllText($secretFile, (ConvertFrom-SecureString $secure))
    }
    $secure = ConvertTo-SecureString ([IO.File]::ReadAllText($secretFile))
    $credential = [PSCredential]::new('local-runtime', $secure)
    Start-Api 8000 $env:EPIC25_PRICE_REFRESH_DATABASE_URL $credential.GetNetworkCredential().Password 'catalog'
    # Existing local review runner configuration, not a production signing key.
    Start-Api 8001 $env:EPIC25_CANDIDATE_REVIEW_DATABASE_URL 'epic23-local-catalog-review-access-token-secret' 'review'
    Write-Output 'Catalog: http://localhost:8000/terminal'
    Write-Output 'Review: http://127.0.0.1:8001/terminal/review'
    Write-Output 'No seeding, migrations, approvals, marketplace polling or Telegram sends performed.'
    if ($OpenBrowser) { Start-Process 'http://localhost:8000/terminal' }
} finally {
    foreach ($key in $saved.Keys) { [Environment]::SetEnvironmentVariable($key, $saved[$key], 'Process') }
}
