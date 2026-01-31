# Fixing Frontend Not Displaying

## Issue: Nothing displayed on localhost:3000

### Quick Fix Steps:

1. **Stop the current frontend server** (if running)
2. **Clear Next.js cache**
3. **Restart the frontend server**
4. **Check for errors**

## Step-by-Step Fix:

### 1. Stop Frontend Server

```powershell
# Find the process
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Where-Object {$_.Id -eq 29424}

# Stop it (replace 29424 with actual PID)
Stop-Process -Id 29424 -Force
```

Or close the PowerShell window running the frontend.

### 2. Clear Next.js Cache

```powershell
cd frontend
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
```

### 3. Verify Environment File

Make sure `frontend/.env.local` exists:

```powershell
cd frontend
if (-not (Test-Path ".env.local")) {
    @"
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@ | Out-File -FilePath ".env.local" -Encoding utf8
}
```

### 4. Reinstall Dependencies (if needed)

```powershell
cd frontend
npm install
```

### 5. Start Frontend Server

```powershell
cd frontend
npm run dev
```

### 6. Check Browser Console

Open http://localhost:3000 and:
- Press F12 to open DevTools
- Check Console tab for errors
- Check Network tab for failed requests

## Common Issues:

### Issue 1: Port 3000 Already in Use

**Solution:**
```powershell
# Kill process on port 3000
netstat -ano | findstr ":3000"
# Note the PID, then:
Stop-Process -Id <PID> -Force

# Or use different port
# Edit frontend/package.json: "dev": "next dev -p 3001"
```

### Issue 2: Build Errors

**Check for TypeScript/Compilation errors:**
```powershell
cd frontend
npm run build
```

**Common fixes:**
- Fix any TypeScript errors shown
- Ensure all dependencies are installed
- Check for missing imports

### Issue 3: Missing Components

**If you see "Module not found" errors:**
```powershell
cd frontend
# Reinstall dependencies
npm install

# Clear cache
Remove-Item -Recurse -Force .next
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue
```

### Issue 4: API Connection Issues

**If frontend can't connect to backend:**
1. Verify backend is running: http://localhost:3001/health
2. Check `frontend/.env.local` has correct API URL
3. Check CORS settings in backend

### Issue 5: Blank Page / 404 Error

**Possible causes:**
- Next.js not properly initialized
- Missing app directory structure
- Route configuration issues

**Fix:**
```powershell
cd frontend
# Clear everything
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# Reinstall
npm install

# Restart
npm run dev
```

## Verify It's Working:

1. **Check server output** - Should see:
   ```
   ▲ Next.js 14.0.4
   - Local:        http://localhost:3000
   - Ready in Xs
   ```

2. **Check browser** - Should see homepage with:
   - Header with "PropertyListings" logo
   - Search bar
   - Categories section
   - Featured listings section

3. **Check Network tab** - Should see successful requests

## Still Not Working?

### Check Logs:

**Frontend logs:**
- Look at the PowerShell window running `npm run dev`
- Check for error messages in red

**Browser console:**
- F12 → Console tab
- Look for JavaScript errors

**Network requests:**
- F12 → Network tab
- Refresh page
- Check which requests are failing

### Manual Test:

1. **Test backend directly:**
   ```powershell
   curl http://localhost:3001/health
   # Should return: {"status":"ok","timestamp":"..."}
   ```

2. **Test frontend API call:**
   ```powershell
   curl http://localhost:3001/api/listings
   # Should return listings JSON or empty array
   ```

3. **Check if Next.js is serving:**
   - Open http://localhost:3000
   - View page source (Ctrl+U)
   - Should see HTML content, not 404

## Alternative: Fresh Start

If nothing works, try a complete fresh start:

```powershell
# Stop all Node processes
Get-Process node | Stop-Process -Force

# Backend
cd backend
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force dist -ErrorAction SilentlyContinue
npm install
npm run dev

# Frontend (new terminal)
cd frontend
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm install
npm run dev
```

## Need More Help?

Check:
- `RUN.md` - Running instructions
- `SETUP.md` - Setup guide
- Browser console errors
- Server terminal output
