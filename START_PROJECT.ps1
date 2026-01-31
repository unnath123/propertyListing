# Property Listing Platform - Start Script
Write-Host "=== Starting Property Listing Platform ===" -ForegroundColor Cyan

# Check if .env files exist
if (-not (Test-Path "backend\.env")) {
    Write-Host "`n⚠ backend/.env not found. Creating with defaults..." -ForegroundColor Yellow
    $backendEnv = @"
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public
JWT_SECRET=dev-secret-key-change-in-production-12345
JWT_EXPIRES_IN=7d
S3_BUCKET_NAME=
S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
S3_ENDPOINT=
S3_PUBLIC_URL=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
ADMIN_EMAIL=admin@example.com
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=5
"@
    Set-Content -Path "backend\.env" -Value $backendEnv
    Write-Host "✓ Created backend/.env" -ForegroundColor Green
}

if (-not (Test-Path "frontend\.env.local")) {
    Write-Host "`n⚠ frontend/.env.local not found. Creating..." -ForegroundColor Yellow
    $frontendEnv = "NEXT_PUBLIC_API_URL=http://localhost:3001/api`nNEXT_PUBLIC_APP_URL=http://localhost:3000"
    Set-Content -Path "frontend\.env.local" -Value $frontendEnv
    Write-Host "✓ Created frontend/.env.local" -ForegroundColor Green
}

# Check PostgreSQL
Write-Host "`nChecking PostgreSQL..." -ForegroundColor Yellow
$pgServices = Get-Service -Name postgresql* -ErrorAction SilentlyContinue
if ($pgServices) {
    $running = $pgServices | Where-Object {$_.Status -eq 'Running'}
    if ($running) {
        Write-Host "✓ PostgreSQL is running" -ForegroundColor Green
    } else {
        Write-Host "⚠ PostgreSQL service found but not running" -ForegroundColor Yellow
        Write-Host "  Attempting to start..." -ForegroundColor Gray
        try {
            $pgServices | ForEach-Object { Start-Service $_.Name -ErrorAction SilentlyContinue }
            Start-Sleep -Seconds 2
            Write-Host "✓ PostgreSQL started" -ForegroundColor Green
        } catch {
            Write-Host "✗ Could not start PostgreSQL automatically" -ForegroundColor Red
            Write-Host "  Please start it manually or install PostgreSQL" -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "⚠ PostgreSQL not found. You need to:" -ForegroundColor Yellow
    Write-Host "  1. Install PostgreSQL from https://www.postgresql.org/download/windows/" -ForegroundColor White
    Write-Host "  2. Or use Docker: docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres" -ForegroundColor White
    Write-Host "  3. Or update DATABASE_URL in backend/.env to use a remote database" -ForegroundColor White
}

# Check if database exists and run migrations
Write-Host "`nSetting up database..." -ForegroundColor Yellow
Set-Location backend
try {
    npx prisma generate 2>&1 | Out-Null
    Write-Host "✓ Prisma client generated" -ForegroundColor Green
    
    # Try to run migrations
    $migrationResult = npx prisma migrate dev --name init 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Database migrations completed" -ForegroundColor Green
    } else {
        Write-Host "⚠ Database migration failed. This is OK if database doesn't exist yet." -ForegroundColor Yellow
        Write-Host "  Error: $($migrationResult -join ' ')" -ForegroundColor Gray
    }
} catch {
    Write-Host "⚠ Could not set up database. Make sure PostgreSQL is running." -ForegroundColor Yellow
}

Set-Location ..

# Start backend
Write-Host "`nStarting backend server..." -ForegroundColor Yellow
$backendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm run dev" -PassThru
Write-Host "✓ Backend starting in new window (PID: $($backendJob.Id))" -ForegroundColor Green
Write-Host "  Backend will run on http://localhost:3001" -ForegroundColor Gray

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend
Write-Host "`nStarting frontend server..." -ForegroundColor Yellow
$frontendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev" -PassThru
Write-Host "✓ Frontend starting in new window (PID: $($frontendJob.Id))" -ForegroundColor Green
Write-Host "  Frontend will run on http://localhost:3000" -ForegroundColor Gray

Write-Host "`n=== Servers Starting ===" -ForegroundColor Cyan
Write-Host "`nAccess the application:" -ForegroundColor Yellow
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "  Backend API: http://localhost:3001/api" -ForegroundColor White
Write-Host "  Health Check: http://localhost:3001/health" -ForegroundColor White
Write-Host "  Admin Login: http://localhost:3000/admin/login" -ForegroundColor White

Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "  1. Wait for both servers to start (check the new windows)" -ForegroundColor White
Write-Host "  2. If database errors appear, set up PostgreSQL first" -ForegroundColor White
Write-Host "  3. Create admin user: cd backend && npm run create-admin" -ForegroundColor White
Write-Host "  4. Open http://localhost:3000 in your browser" -ForegroundColor White

Write-Host "`nTo stop servers, close the PowerShell windows or press Ctrl+C" -ForegroundColor Gray
