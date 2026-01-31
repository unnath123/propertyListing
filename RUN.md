# Running the Project

## Quick Start

I've started both servers in separate PowerShell windows. Here's what's happening:

### Backend Server
- **Location**: New PowerShell window
- **URL**: http://localhost:3001
- **Status**: Starting...
- **Note**: Will show database connection errors if PostgreSQL isn't set up

### Frontend Server  
- **Location**: New PowerShell window
- **URL**: http://localhost:3000
- **Status**: Starting...

## Current Status

✅ **Dependencies Installed**
- Backend packages installed
- Frontend packages installed

⚠️ **PostgreSQL Required**
- The backend needs PostgreSQL to run
- Database connection will fail until PostgreSQL is set up

## Next Steps

### Option 1: Install PostgreSQL (Recommended)

1. **Download PostgreSQL**: https://www.postgresql.org/download/windows/
2. **Install** with default settings (remember the password you set)
3. **Update** `backend/.env` with your PostgreSQL password:
   ```
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/propertylisting?schema=public
   ```
4. **Create database**:
   ```powershell
   psql -U postgres
   CREATE DATABASE propertylisting;
   \q
   ```
5. **Run migrations**:
   ```powershell
   cd backend
   npx prisma migrate dev --name init
   ```
6. **Create admin user**:
   ```powershell
   cd backend
   npm run create-admin
   ```

### Option 2: Use Docker for PostgreSQL

```powershell
docker run -d --name postgres-property -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres
```

Then update `backend/.env`:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/propertylisting?schema=public
```

### Option 3: Use Remote Database

Update `backend/.env` with your remote database connection string.

## After PostgreSQL is Set Up

1. **Restart backend** (close and reopen the backend PowerShell window, or run):
   ```powershell
   cd backend
   npm run dev
   ```

2. **Verify backend is running**:
   - Open http://localhost:3001/health
   - Should see: `{"status":"ok","timestamp":"..."}`

3. **Access frontend**:
   - Open http://localhost:3000
   - Should see the homepage

4. **Login to admin**:
   - Go to http://localhost:3000/admin/login
   - Use the credentials you created with `npm run create-admin`

## Troubleshooting

### Backend Won't Start
- Check if port 3001 is available
- Verify PostgreSQL is running
- Check `backend/.env` file exists
- Look at error messages in the backend window

### Frontend Won't Start
- Check if port 3000 is available
- Verify `frontend/.env.local` exists
- Check backend is running first

### Database Connection Errors
- Verify PostgreSQL is installed and running
- Check `DATABASE_URL` in `backend/.env`
- Ensure database `propertylisting` exists
- Run migrations: `npx prisma migrate dev`

### Port Already in Use
- Change `PORT=3001` in `backend/.env` to another port
- Update `NEXT_PUBLIC_API_URL` in `frontend/.env.local` to match

## Access Points

Once everything is running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health
- **Admin Login**: http://localhost:3000/admin/login

## Stopping Servers

- Close the PowerShell windows
- Or press `Ctrl+C` in each window

## Need Help?

Check these files:
- `SETUP.md` - Detailed setup instructions
- `QUICK_START.md` - Quick reference
- `DEPLOYMENT.md` - Production deployment guide
