# Push Code to GitHub - Instructions

## Current Status

Your code is committed locally. To push to GitHub, you need to authenticate.

## Option 1: Push with Authentication (Recommended)

Run this command in PowerShell:

```powershell
cd D:\WebDev\propertyListing
git push -u origin main
```

**You'll be prompted for:**
- **Username**: `unnath123` (your GitHub username)
- **Password**: Use a **Personal Access Token** (not your GitHub password)

### Create Personal Access Token:

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `propertyListing-push`
4. Select scopes: Check **`repo`** (full control of private repositories)
5. Click **"Generate token"**
6. **Copy the token** (you won't see it again!)

7. When prompted for password, **paste the token** (not your GitHub password)

## Option 2: Use SSH (Alternative)

If you have SSH keys set up:

```powershell
cd D:\WebDev\propertyListing
git remote set-url origin git@github.com:unnath123/propertyListing.git
git push -u origin main
```

## Option 3: Use GitHub Desktop

1. Open GitHub Desktop
2. File → Add Local Repository
3. Select `D:\WebDev\propertyListing`
4. Click "Publish repository" or "Push origin"

## Verify Push

After pushing, check:
- https://github.com/unnath123/propertyListing

You should see all your files there!

## Troubleshooting

### "Authentication failed"
- Make sure you're using a Personal Access Token, not your password
- Token must have `repo` scope

### "Remote branch doesn't exist"
- This is normal for first push
- `git push -u origin main` will create it

### "Permission denied"
- Check your GitHub username is correct
- Verify token has correct permissions
