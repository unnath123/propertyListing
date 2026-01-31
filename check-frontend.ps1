Write-Host "=== Frontend Diagnostic Check ===" -ForegroundColor Cyan
Write-Host ""

# Check if frontend server is running
Write-Host "1. Checking if frontend server is running..." -ForegroundColor Yellow
$port3000 = netstat -ano | findstr ":3000" | Select-String "LISTENING"
if ($port3000) {
    Write-Host "   ✓ Port 3000 is in use (server likely running)" -ForegroundColor Green
} else {
    Write-Host "   ✗ Port 3000 is not in use (server not running)" -ForegroundColor Red
    Write-Host "   → Start server: cd frontend && npm run dev" -ForegroundColor Gray
}

Write-Host ""

# Check if .env.local exists
Write-Host "2. Checking environment file..." -ForegroundColor Yellow
if (Test-Path "frontend\.env.local") {
    Write-Host "   ✓ frontend/.env.local exists" -ForegroundColor Green
    Get-Content "frontend\.env.local" | ForEach-Object { Write-Host "     $_" -ForegroundColor Gray }
} else {
    Write-Host "   ✗ frontend/.env.local missing" -ForegroundColor Red
    Write-Host "   → Creating it now..." -ForegroundColor Gray
    @"
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@ | Out-File -FilePath "frontend\.env.local" -Encoding utf8
    Write-Host "   ✓ Created frontend/.env.local" -ForegroundColor Green
}

Write-Host ""

# Check if .next folder exists
Write-Host "3. Checking Next.js build..." -ForegroundColor Yellow
if (Test-Path "frontend\.next") {
    Write-Host "   ✓ .next folder exists (app has been built)" -ForegroundColor Green
} else {
    Write-Host "   ⚠ .next folder missing (will be created on first run)" -ForegroundColor Yellow
}

Write-Host ""

# Test backend connection
Write-Host "4. Testing backend connection..." -ForegroundColor Yellow
try {
    $backend = Invoke-WebRequest -Uri "http://localhost:3001/health" -TimeoutSec 2 -UseBasicParsing
    Write-Host "   ✓ Backend is running: $($backend.Content)" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Backend not responding: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""

# Test frontend
Write-Host "5. Testing frontend..." -ForegroundColor Yellow
try {
    $frontend = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 3 -UseBasicParsing
    if ($frontend.StatusCode -eq 200) {
        Write-Host "   ✓ Frontend is responding! Status: $($frontend.StatusCode)" -ForegroundColor Green
        Write-Host "   → Open http://localhost:3000 in your browser" -ForegroundColor Gray
    }
} catch {
    Write-Host "   ✗ Frontend not responding: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   → Check the PowerShell window running 'npm run dev' for errors" -ForegroundColor Gray
}

Write-Host ""
Write-Host "=== Diagnostic Complete ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. If frontend not running, start it: cd frontend && npm run dev" -ForegroundColor White
Write-Host "2. Wait 10-15 seconds for Next.js to compile" -ForegroundColor White
Write-Host "3. Open http://localhost:3000 in your browser" -ForegroundColor White
Write-Host "4. Check browser console (F12) for any errors" -ForegroundColor White
