# Property Listing Platform Setup Script
Write-Host "=== Property Listing Platform Setup ===" -ForegroundColor Cyan

# Check if .env files exist
$backendEnv = "backend\.env"
$frontendEnv = "frontend\.env.local"

# Backend .env setup
if (-not (Test-Path $backendEnv)) {
    Write-Host "`nCreating backend/.env file..." -ForegroundColor Yellow
    $dbUrl = Read-Host "Enter PostgreSQL DATABASE_URL (e.g., postgresql://postgres:password@localhost:5432/propertylisting)"
    if ([string]::IsNullOrWhiteSpace($dbUrl)) {
        $dbUrl = "postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public"
        Write-Host "Using default: $dbUrl" -ForegroundColor Gray
    }
    
    $jwtSecret = Read-Host "Enter JWT_SECRET (or press Enter for default)"
    if ([string]::IsNullOrWhiteSpace($jwtSecret)) {
        $jwtSecret = "dev-secret-key-change-in-production-" + (New-Guid).ToString().Substring(0, 8)
    }
    
    $envContent = @"
# Database
DATABASE_URL="$dbUrl"

# JWT
JWT_SECRET="$jwtSecret"
JWT_EXPIRES_IN="7d"

# AWS S3 (Optional - leave empty for now)
S3_BUCKET_NAME=""
S3_REGION="us-east-1"
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
S3_ENDPOINT=""
S3_PUBLIC_URL=""

# Email (Optional)
SMTP_HOST=""
SMTP_PORT=587
SMTP_USER=""
SMTP_PASSWORD=""
ADMIN_EMAIL="admin@example.com"

# Server
PORT=3001
NODE_ENV="development"
CORS_ORIGIN="http://localhost:3000"

# Security
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=5
"@
    
    Set-Content -Path $backendEnv -Value $envContent
    Write-Host "✓ Created backend/.env" -ForegroundColor Green
} else {
    Write-Host "✓ backend/.env already exists" -ForegroundColor Green
}

# Frontend .env.local setup
if (-not (Test-Path $frontendEnv)) {
    Write-Host "`nCreating frontend/.env.local file..." -ForegroundColor Yellow
    $envContent = @"
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@
    Set-Content -Path $frontendEnv -Value $envContent
    Write-Host "✓ Created frontend/.env.local" -ForegroundColor Green
} else {
    Write-Host "✓ frontend/.env.local already exists" -ForegroundColor Green
}

Write-Host "`n=== Setup Complete ===" -ForegroundColor Cyan
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Make sure PostgreSQL is running" -ForegroundColor White
Write-Host "2. Create database: createdb propertylisting (or use psql)" -ForegroundColor White
Write-Host "3. Run: cd backend && npx prisma migrate dev" -ForegroundColor White
Write-Host "4. Create admin: cd backend && npm run create-admin" -ForegroundColor White
Write-Host "5. Start backend: cd backend && npm run dev" -ForegroundColor White
Write-Host "6. Start frontend: cd frontend && npm run dev" -ForegroundColor White
