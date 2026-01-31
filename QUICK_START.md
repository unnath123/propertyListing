# Quick Start Guide

## Prerequisites Check

Before running, ensure you have:
- ✅ Node.js 18+ installed
- ✅ PostgreSQL installed and running
- ✅ npm installed

## Step 1: Start PostgreSQL

**Windows:**
```powershell
# Check if PostgreSQL service is running
Get-Service -Name postgresql*

# If not running, start it:
Start-Service postgresql-x64-14  # Adjust version number as needed

# Or start via Services app (services.msc)
```

**Alternative - Create database manually:**
```powershell
# Using psql
psql -U postgres
CREATE DATABASE propertylisting;
\q
```

## Step 2: Verify Database Connection

The default connection string is:
```
postgresql://postgres:postgres@localhost:5432/propertylisting
```

**Update `backend/.env` if your PostgreSQL credentials are different:**
- Username (default: `postgres`)
- Password (default: `postgres`)
- Port (default: `5432`)

## Step 3: Run Database Migrations

```powershell
cd backend
npx prisma migrate dev --name init
```

## Step 4: Create Admin User

```powershell
cd backend
npm run create-admin
# Follow prompts to enter email and password
```

## Step 5: Start Backend Server

```powershell
cd backend
npm run dev
# Server will run on http://localhost:3001
```

## Step 6: Start Frontend Server

**In a new terminal:**
```powershell
cd frontend
npm run dev
# App will run on http://localhost:3000
```

## Step 7: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health
- **Admin Login**: http://localhost:3000/admin/login

## Troubleshooting

### PostgreSQL Connection Issues

**Error: "Can't reach database server"**

1. Check if PostgreSQL is running:
   ```powershell
   Get-Service postgresql*
   ```

2. Start PostgreSQL service:
   ```powershell
   Start-Service postgresql-x64-14
   ```

3. Verify connection:
   ```powershell
   psql -U postgres -h localhost -p 5432
   ```

4. Create database if it doesn't exist:
   ```sql
   CREATE DATABASE propertylisting;
   ```

### Port Already in Use

If port 3000 or 3001 is in use:
- Change `PORT` in `backend/.env`
- Change port in `frontend/.env.local` (update API URL too)

### Missing Dependencies

If you see module errors:
```powershell
cd backend
npm install

cd ../frontend
npm install
```

## Next Steps

1. ✅ Login to admin dashboard
2. ✅ Create your first listing
3. ✅ Upload images (requires S3 setup)
4. ✅ View listing on public site
5. ✅ Test inquiry form

## S3 Setup (Optional for Image Uploads)

Image uploads require AWS S3 configuration. For now, you can:
- Create listings without images
- Test all other functionality
- Set up S3 later (see DEPLOYMENT.md)

To enable image uploads:
1. Create AWS S3 bucket
2. Get AWS credentials
3. Update `backend/.env` with S3 credentials

## Development Tips

- Backend hot-reloads automatically
- Frontend hot-reloads automatically
- Check console for errors
- Use browser DevTools for frontend debugging
