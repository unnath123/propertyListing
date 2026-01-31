# Setup Instructions

Complete setup guide for the Property Listing Platform.

## Prerequisites

Before you begin, ensure you have:

- **Node.js 18+** installed ([Download](https://nodejs.org/))
- **PostgreSQL 14+** installed and running ([Download](https://www.postgresql.org/download/))
- **npm** or **yarn** package manager
- **AWS Account** (for S3 storage) or S3-compatible service
- **Git** (for cloning the repository)

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd propertyListing
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your configuration
# See Environment Variables section below
```

### 3. Database Setup

```bash
# Create PostgreSQL database
createdb propertylisting

# Or using psql
psql -U postgres
CREATE DATABASE propertylisting;
\q

# Update DATABASE_URL in backend/.env
# Format: postgresql://username:password@localhost:5432/propertylisting

# Run migrations
npx prisma migrate dev

# Generate Prisma Client
npx prisma generate
```

### 4. Create Admin User

```bash
cd backend
npm run create-admin
# Follow prompts to create admin account
```

### 5. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local with your API URL
# NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 6. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

### 7. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Admin Login**: http://localhost:3000/admin/login

## Environment Variables

### Backend (.env)

Create `backend/.env` with the following:

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/propertylisting?schema=public"

# JWT Secret (generate a strong random string)
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# AWS S3 Configuration
S3_BUCKET_NAME="property-listings-media"
S3_REGION="us-east-1"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
S3_ENDPOINT="" # Leave empty for AWS S3

# Email Configuration (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
ADMIN_EMAIL="admin@example.com"

# Server Configuration
PORT=3001
NODE_ENV="development"
CORS_ORIGIN="http://localhost:3000"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=5
```

### Frontend (.env.local)

Create `frontend/.env.local` with:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## AWS S3 Setup

### 1. Create S3 Bucket

1. Go to [AWS S3 Console](https://console.aws.amazon.com/s3/)
2. Click "Create bucket"
3. Name: `property-listings-media` (or your preferred name)
4. Region: Choose your preferred region
5. Uncheck "Block all public access" (or configure bucket policy)
6. Click "Create bucket"

### 2. Configure Bucket Policy

Go to bucket → Permissions → Bucket Policy:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::property-listings-media/*"
        }
    ]
}
```

### 3. Configure CORS

Go to bucket → Permissions → CORS:

```json
[
    {
        "AllowedHeaders": ["*"],
        "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
        "AllowedOrigins": ["*"],
        "ExposeHeaders": []
    }
]
```

### 4. Create IAM User

1. Go to [IAM Console](https://console.aws.amazon.com/iam/)
2. Create new user: `property-listing-service`
3. Attach policy: `AmazonS3FullAccess` (or create custom policy)
4. Save Access Key ID and Secret Access Key
5. Add to backend `.env`

## Database Schema

The Prisma schema is located at `backend/prisma/schema.prisma`.

### Models

- **AdminUser**: Admin authentication
- **Listing**: Property listings
- **Media**: Images and documents
- **Inquiry**: Lead inquiries

### Running Migrations

```bash
cd backend

# Create new migration
npx prisma migrate dev --name migration-name

# Apply migrations (production)
npx prisma migrate deploy

# View database in Prisma Studio
npx prisma studio
```

## Troubleshooting

### Database Connection Issues

**Error:** `Can't reach database server`

**Solutions:**
- Verify PostgreSQL is running: `pg_isready`
- Check connection string format
- Verify database exists
- Check firewall settings

### S3 Upload Failures

**Error:** `Access Denied` or upload fails

**Solutions:**
- Verify AWS credentials
- Check IAM user permissions
- Verify bucket name matches `.env`
- Check bucket policy allows uploads
- Verify CORS configuration

### Port Already in Use

**Error:** `Port 3000/3001 already in use`

**Solutions:**
```bash
# Find process using port
lsof -i :3001

# Kill process
kill -9 <PID>

# Or change port in .env
```

### Prisma Client Not Generated

**Error:** `Cannot find module '@prisma/client'`

**Solution:**
```bash
cd backend
npx prisma generate
```

### CORS Errors

**Error:** `CORS policy blocked`

**Solutions:**
- Verify `CORS_ORIGIN` in backend `.env` matches frontend URL
- Check backend server is running
- Verify API URL in frontend `.env.local`

### JWT Token Issues

**Error:** `Invalid or expired token`

**Solutions:**
- Clear browser localStorage
- Log in again
- Verify `JWT_SECRET` is set correctly
- Check token expiration settings

## Development Tips

### Hot Reload

Both frontend and backend support hot reload:
- Backend: Uses `tsx watch`
- Frontend: Next.js Fast Refresh

### Database Seeding (Optional)

Create a seed script at `backend/prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Add seed data here
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

Add to `package.json`:
```json
"prisma": {
  "seed": "tsx prisma/seed.ts"
}
```

Run: `npx prisma db seed`

### Testing API Endpoints

Use tools like:
- **Postman**: Import API collection
- **curl**: Command-line testing
- **Thunder Client**: VS Code extension

Example:
```bash
# Test health endpoint
curl http://localhost:3001/health

# Test listings endpoint
curl http://localhost:3001/api/listings
```

### Viewing Logs

**Backend:**
- Console output shows all requests
- Errors logged to console

**Frontend:**
- Browser DevTools Console
- Next.js shows build errors

## Next Steps

1. **Create your first listing** via admin dashboard
2. **Upload images** to test media functionality
3. **Test inquiry form** on a listing page
4. **Review documentation**:
   - [Architecture](./ARCHITECTURE.md)
   - [Admin Guide](./docs/ADMIN_GUIDE.md)
   - [API Documentation](./docs/API.md)
   - [Deployment Guide](./DEPLOYMENT.md)

## Getting Help

If you encounter issues:

1. Check this setup guide
2. Review error messages carefully
3. Check console logs (backend and browser)
4. Verify all environment variables are set
5. Ensure all services are running
6. Review documentation files

## Production Checklist

Before deploying to production:

- [ ] Change `JWT_SECRET` to strong random string
- [ ] Set `NODE_ENV=production`
- [ ] Use production database
- [ ] Configure production S3 bucket
- [ ] Set up SSL/HTTPS
- [ ] Configure email service
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Review security settings
- [ ] Test all functionality

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed production deployment instructions.
