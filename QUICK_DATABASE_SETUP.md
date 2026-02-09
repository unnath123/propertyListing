# Quick Database Setup - Fix "Can't reach database server"

## The Problem

Your backend needs PostgreSQL to work. Right now it's trying to connect but can't find it.

## Solution: Choose One Option

---

## 🚀 Option 1: Docker (EASIEST - Recommended)

If you have Docker Desktop installed:

### Step 1: Start PostgreSQL with Docker

Open PowerShell and run:

```powershell
docker run -d --name postgres-property -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=propertylisting -p 5432:5432 postgres:15
```

This will:
- Download PostgreSQL 15 (if needed)
- Start it in a container
- Create database `propertylisting`
- Set password to `postgres`
- Expose on port 5432

### Step 2: Verify It's Running

```powershell
docker ps
``` 

You should see `postgres-property` in the list.

### Step 3: Update backend/.env

Make sure `backend/.env` has:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public
```

### Step 4: Run Database Setup

```powershell
cd backend
npx prisma migrate dev --name init
```

### Step 5: Create Admin User

```powershell
cd backend
npm run create-admin
```

### Step 6: Restart Backend

Stop the backend (Ctrl+C) and restart:

```powershell
cd backend
npm run dev
```

**Done!** ✅

---

## 📦 Option 2: Install PostgreSQL (If No Docker)

### Step 1: Download PostgreSQL

1. Go to: https://www.postgresql.org/download/windows/
2. Click "Download the installer"
3. Download PostgreSQL 15 or 16

### Step 2: Install

1. Run the installer
2. **Important**: Remember the password you set for `postgres` user!
3. Keep default port: `5432`
4. Complete installation

### Step 3: Start PostgreSQL Service

```powershell
# Find the service name
Get-Service -Name postgresql*

# Start it (replace XX with version number)
Start-Service postgresql-x64-15
```

Or use Services app:
- Press `Win + R`, type `services.msc`
- Find "postgresql" service
- Right-click → Start

### Step 4: Create Database

Open PowerShell:

```powershell
# Navigate to PostgreSQL bin folder (adjust path)
cd "C:\Program Files\PostgreSQL\15\bin"

# Connect to PostgreSQL
.\psql.exe -U postgres

# Enter your password when prompted
# Then run:
CREATE DATABASE propertylisting;
\q
```

### Step 5: Update backend/.env

Edit `backend/.env` and set:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/propertylisting?schema=public
```

Replace `YOUR_PASSWORD` with the password you set during installation.

### Step 6: Run Database Setup

```powershell
cd backend
npx prisma migrate dev --name init
```

### Step 7: Create Admin User

```powershell
cd backend
npm run create-admin
```

### Step 8: Restart Backend

```powershell
cd backend
npm run dev
```

**Done!** ✅

---

## ✅ Verify It's Working

After setup, test:

1. **Backend Health:**
   ```
   http://localhost:3001/health
   ```
   Should return: `{"status":"ok","timestamp":"..."}`

2. **Try Login:**
   ```
   http://localhost:3000/admin/login
   ```
   Should show login page (no database errors)

3. **Check Backend Terminal:**
   - No more "Can't reach database server" errors
   - Should see "Server running on port 3001"

---

## 🐳 Docker Commands Reference

**Start PostgreSQL:**
```powershell
docker run -d --name postgres-property -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=propertylisting -p 5432:5432 postgres:15
```

**Stop PostgreSQL:**
```powershell
docker stop postgres-property
```

**Start Again (if stopped):**
```powershell
docker start postgres-property
```

**Remove Container:**
```powershell
docker rm -f postgres-property
```

**View Logs:**
```powershell
docker logs postgres-property
```

---

## ❓ Troubleshooting

### "Docker command not found"
- Install Docker Desktop: https://www.docker.com/products/docker-desktop
- Or use Option 2 (Install PostgreSQL)

### "Port 5432 already in use"
- Another PostgreSQL is running
- Stop it or use different port

### "Authentication failed"
- Wrong password in `DATABASE_URL`
- Update `backend/.env` with correct password

### "Database does not exist"
- Run: `CREATE DATABASE propertylisting;` in psql

### Still having issues?
- Check `SETUP_POSTGRESQL.md` for detailed troubleshooting
- Check backend terminal for specific error messages

---

## 🎯 Quick Start (Copy-Paste)

**If you have Docker:**

```powershell
# 1. Start PostgreSQL
docker run -d --name postgres-property -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=propertylisting -p 5432:5432 postgres:15

# 2. Setup database
cd backend
npx prisma migrate dev --name init

# 3. Create admin
npm run create-admin

# 4. Restart backend (stop current, then)
npm run dev
```

**That's it!** 🎉
