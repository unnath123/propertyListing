# Setting Up PostgreSQL - Quick Guide

## Error You're Seeing

```
Can't reach database server at `localhost:5432`
```

This means PostgreSQL is not running or not installed.

---

## Option 1: Install PostgreSQL (Recommended for Production)

### Windows Installation:

1. **Download PostgreSQL:**
   - Go to: https://www.postgresql.org/download/windows/
   - Click "Download the installer"
   - Download the latest version (15.x or 16.x)

2. **Run the Installer:**
   - Run the downloaded `.exe` file
   - Follow the installation wizard
   - **Important**: Remember the password you set for the `postgres` user!
   - Default port: `5432` (keep this)
   - Default location: `C:\Program Files\PostgreSQL\XX`

3. **After Installation:**
   - PostgreSQL service should start automatically
   - Verify it's running:
     ```powershell
     Get-Service -Name postgresql*
     ```

4. **Create the Database:**
   ```powershell
   # Option A: Using psql command line
   psql -U postgres
   # Enter your password when prompted
   CREATE DATABASE propertylisting;
   \q
   
   # Option B: Using pgAdmin (GUI tool installed with PostgreSQL)
   # Open pgAdmin, connect to server, right-click Databases → Create → Database
   # Name: propertylisting
   ```

5. **Update backend/.env:**
   ```env
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/propertylisting?schema=public
   ```
   Replace `YOUR_PASSWORD` with the password you set during installation.

6. **Run Migrations:**
   ```powershell
   cd backend
   npx prisma migrate dev --name init
   ```

7. **Create Admin User:**
   ```powershell
   cd backend
   npm run create-admin
   ```

8. **Restart Backend:**
   - Stop the backend server (Ctrl+C)
   - Start again: `npm run dev`

---

## Option 2: Use Docker (Easier, No Installation)

If you have Docker installed:

### Start PostgreSQL Container:

```powershell
docker run -d `
  --name postgres-property `
  -e POSTGRES_PASSWORD=postgres `
  -e POSTGRES_DB=propertylisting `
  -p 5432:5432 `
  postgres:15
```

This will:
- Download PostgreSQL 15 image
- Create a container named `postgres-property`
- Set password to `postgres`
- Create database `propertylisting`
- Expose port 5432

### Verify Container is Running:

```powershell
docker ps
```

You should see `postgres-property` in the list.

### Update backend/.env:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public
```

### Run Migrations:

```powershell
cd backend
npx prisma migrate dev --name init
```

### Create Admin User:

```powershell
cd backend
npm run create-admin
```

### Restart Backend:

Stop and restart the backend server.

---

## Option 3: Use Remote Database (If You Have One)

If you have a remote PostgreSQL database:

1. **Update backend/.env:**
   ```env
   DATABASE_URL=postgresql://username:password@your-host:5432/database_name?schema=public
   ```

2. **Run migrations:**
   ```powershell
   cd backend
   npx prisma migrate dev --name init
   ```

---

## Quick Setup Script (Docker)

If you have Docker, run this one command:

```powershell
docker run -d --name postgres-property -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=propertylisting -p 5432:5432 postgres:15
```

Then update `backend/.env`:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public
```

Then:
```powershell
cd backend
npx prisma migrate dev --name init
npm run create-admin
```

---

## Verify PostgreSQL is Running

### Check Service Status:

```powershell
Get-Service -Name postgresql*
```

Should show `Running` status.

### Test Connection:

```powershell
psql -U postgres -h localhost -p 5432 -d propertylisting
```

If it asks for password and connects, it's working!

### Or Test with Prisma:

```powershell
cd backend
npx prisma db pull
```

Should connect successfully.

---

## Troubleshooting

### "Service not found"

PostgreSQL is not installed. Use Option 1 or Option 2 above.

### "Connection refused"

PostgreSQL service is not running:

```powershell
# Start the service
Start-Service postgresql-x64-15  # Adjust version number

# Or find the service name first
Get-Service -Name postgresql*
```

### "Authentication failed"

Wrong password in `DATABASE_URL`. Update `backend/.env` with correct password.

### "Database does not exist"

Create it:
```sql
CREATE DATABASE propertylisting;
```

### "Port 5432 already in use"

Another PostgreSQL instance is running. Either:
- Stop the other instance
- Use a different port (update connection string)

---

## After Setup

Once PostgreSQL is running:

1. ✅ Database created
2. ✅ Migrations run: `npx prisma migrate dev`
3. ✅ Admin user created: `npm run create-admin`
4. ✅ Backend restarted
5. ✅ Test: http://localhost:3001/health should work
6. ✅ Test login: http://localhost:3000/admin/login

---

## Recommended: Docker Setup

**Easiest option** - No installation needed:

```powershell
# One command to start PostgreSQL
docker run -d --name postgres-property -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=propertylisting -p 5432:5432 postgres:15

# Update .env (already done if you used default)
# DATABASE_URL=postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public

# Setup database
cd backend
npx prisma migrate dev --name init
npm run create-admin

# Restart backend
npm run dev
```

That's it! 🎉

---

## Need Help?

- Check if PostgreSQL service is running
- Verify `DATABASE_URL` in `backend/.env` is correct
- Check backend terminal for detailed error messages
- Make sure port 5432 is not blocked by firewall
