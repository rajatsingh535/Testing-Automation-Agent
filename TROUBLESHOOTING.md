# Troubleshooting Guide

## MongoDB Not Installed

**Error:** Connection refused or "mongod not found"

**Solution - Option 1: Install MongoDB Locally (Recommended for Development)**

```bash
# Install MongoDB via Homebrew
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB
brew services start mongodb-community@7.0

# Verify it's running
pgrep -l mongod
# Should show: [PID] mongod

# Test connection
mongosh
# Type 'exit' to close
```

**Solution - Option 2: Use MongoDB Atlas (No Installation - Fastest)**

1. **Sign up for free:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Create a free account

2. **Create a cluster:**
   - Choose "Free" tier (M0)
   - Select a cloud provider and region (choose one close to you)
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Set up access:**
   - Click "Database Access" → Add Database User
   - Username: `testuser`
   - Password: Create a strong password (save it!)
   - Click "Add User"
   
   - Click "Network Access" → Add IP Address
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

4. **Get connection string:**
   - Click "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://testuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

5. **Update .env file:**
   ```bash
   # Open .env in your editor
   # Replace the MONGODB_URI line with:
   MONGODB_URI=mongodb+srv://testuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/testing-automation-agent?retryWrites=true&w=majority
   
   # Replace YOUR_PASSWORD with your actual password
   # Add /testing-automation-agent before the ?
   ```

6. **Test the connection:**
   ```bash
   npm run dev
   # Should see: ✅ MongoDB connected
   ```

## Quick Start with Atlas (5 Minutes)

If you want to get started immediately without installing MongoDB:

```bash
# 1. Sign up at https://mongodb.com/cloud/atlas
# 2. Create free cluster (M0)
# 3. Add database user
# 4. Allow network access
# 5. Get connection string
# 6. Update .env:

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/testing-automation-agent

# 7. Start the app
npm run dev
```

## Other Common Issues

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::3000`

**Solution:**
```bash
# Kill processes on ports
lsof -ti:3000 | xargs kill  # Frontend
lsof -ti:3001 | xargs kill  # Backend
lsof -ti:4000 | xargs kill  # Demo app

# Or use different ports in .env:
PORT=3002  # Backend port
```

### Module Not Found

**Error:** `Cannot find module '@/hooks/useAuth'`

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json .next
npm install

# Make sure jsconfig.json exists (should be there already)
cat jsconfig.json
```

### Next.js Build Errors

**Error:** `Module not found` or TypeScript errors

**Solution:**
```bash
# Remove any stale TypeScript files
rm -f tsconfig.json

# Rebuild
rm -rf .next
npm run build
```

### Demo App Not Working

**Error:** `Cannot GET /` or connection refused on port 4000

**Solution:**
```bash
cd demo-app

# Install dependencies
npm install

# Start
npm start

# Should see: 🐛 Demo app with bugs running on http://localhost:4000
```

## Verification Steps

### 1. Check MongoDB Connection

**Local MongoDB:**
```bash
# Check if running
pgrep -l mongod

# Should show process ID and 'mongod'
# If empty, start it:
brew services start mongodb-community@7.0
```

**Atlas MongoDB:**
```bash
# Test connection with node
node -e "
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI || 'your-connection-string')
  .then(() => { console.log('✅ Connected'); process.exit(0); })
  .catch(err => { console.error('❌ Error:', err.message); process.exit(1); });
"
```

### 2. Check Ports are Available

```bash
# Check what's using the ports
lsof -i:3000  # Frontend
lsof -i:3001  # Backend
lsof -i:4000  # Demo app

# If something is using them, kill it:
lsof -ti:3000 | xargs kill
```

### 3. Check Environment Variables

```bash
# View .env file
cat .env

# Should have:
# - PORT=3001
# - MONGODB_URI=mongodb://... (or mongodb+srv://...)
# - JWT_SECRET=some-secret-string
# - NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 4. Test Backend Server

```bash
# Start backend only
node server.js

# Should see:
# ✅ MongoDB connected
# 🚀 Server running on port 3001

# If you see this, backend is working!
# Press Ctrl+C and run full app
```

### 5. Test Frontend

```bash
# Start frontend only
npm run dev:client

# Should see:
# ▲ Next.js 14.2.35
# ✓ Ready in XXXms
# ○ Local:        http://localhost:3000

# Visit http://localhost:3000
```

## Step-by-Step: First Time Setup

**Complete setup from scratch:**

```bash
# 1. Navigate to project
cd /Users/rajatsingh/Desktop/Projects/testing-automation-agent

# 2. Install dependencies (if not done)
npm install

# 3. Set up MongoDB
# Option A: Local
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0

# Option B: Atlas
# Follow "MongoDB Atlas Setup" section above

# 4. Verify .env exists
cat .env

# 5. Test backend
node server.js
# Should see: ✅ MongoDB connected
# Press Ctrl+C

# 6. Run full app
npm run dev

# 7. Open browser
# http://localhost:3000
```

## Still Not Working?

### Get Detailed Error Messages

```bash
# Start with verbose logging
DEBUG=* npm run dev

# Or check each service separately:

# Terminal 1 - Backend
node server.js

# Terminal 2 - Frontend
npm run dev:client

# Terminal 3 - Demo app (optional)
cd demo-app && npm start
```

### Check System Requirements

```bash
# Node version (need 18+)
node --version
# Should be v18.x.x or higher

# npm version
npm --version
# Should be 9.x.x or higher

# Check if ports are blocked by firewall
# macOS: System Preferences → Security & Privacy → Firewall
```

### Common Error Messages

**"Cannot connect to MongoDB"**
- MongoDB not running
- Wrong connection string in .env
- Network issue (Atlas)
- Firewall blocking connection

**"Module not found"**
- Run `npm install`
- Delete `node_modules` and reinstall
- Check `jsconfig.json` exists

**"Port already in use"**
- Another process using the port
- Kill it: `lsof -ti:3000 | xargs kill`
- Or change port in .env

**"JWT_SECRET not defined"**
- .env file missing or not loaded
- Check .env exists in project root
- Restart server after editing .env

## Success Checklist

When everything is working, you should see:

```bash
# Terminal output:
✅ MongoDB connected
🚀 Server running on port 3001
▲ Next.js 14.2.35
✓ Ready in XXXms
○ Local:        http://localhost:3000

# Browser:
- http://localhost:3000 → Shows login page
- http://localhost:3001/api/health → Shows {"status":"ok"}
- http://localhost:4000 → Shows demo todo app (if running)

# Actions:
✅ Can sign up
✅ Can login
✅ Can create project
✅ Can see dashboard
✅ Can logout
```

## Need More Help?

1. **Check the logs** - Terminal output usually shows the exact error
2. **Try MongoDB Atlas** - Faster than local install, free tier available
3. **Verify .env file** - Most issues come from missing or wrong environment variables
4. **Clean install** - `rm -rf node_modules .next && npm install`

## MongoDB Atlas Setup (Detailed)

Since MongoDB Atlas is the fastest way to get started, here's a complete walkthrough:

### 1. Create Account
- Visit: https://www.mongodb.com/cloud/atlas/register
- Sign up with email or Google

### 2. Create Organization & Project
- Organization name: "My Projects" (or anything)
- Project name: "Testing Agent"

### 3. Build Database
- Click "Build a Database"
- Choose "M0 FREE" tier
- Provider: AWS, Google Cloud, or Azure (any is fine)
- Region: Choose closest to you
- Cluster Name: "Cluster0" (default is fine)
- Click "Create"

### 4. Security Quickstart
**Database Access:**
- Username: `testuser`
- Password: Click "Autogenerate Secure Password" and copy it
- Click "Create User"

**Network Access:**
- Click "Add IP Address"
- Click "Allow Access from Anywhere" (0.0.0.0/0)
- Click "Confirm"

### 5. Connect
- Click "Connect" button on your cluster
- Choose "Drivers"
- Select "Node.js" and version "4.1 or later"
- Copy the connection string

### 6. Update .env
```bash
# Your connection string looks like:
mongodb+srv://testuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

# Replace <password> with your actual password
# Add database name before the ?
# Final format:
MONGODB_URI=mongodb+srv://testuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/testing-automation-agent?retryWrites=true&w=majority
```

### 7. Test
```bash
npm run dev

# Should see:
# ✅ MongoDB connected
```

**Done!** Your cloud database is ready. No local MongoDB installation needed.

---

## Quick Reference

| Issue | Command | Expected Result |
|-------|---------|-----------------|
| Check MongoDB | `pgrep -l mongod` | Shows process ID |
| Start MongoDB | `brew services start mongodb-community` | Service started |
| Kill port 3000 | `lsof -ti:3000 \| xargs kill` | Port freed |
| Clean install | `rm -rf node_modules && npm i` | Fresh install |
| Check env | `cat .env` | Shows variables |
| Test backend | `node server.js` | MongoDB connected |
| Test frontend | `npm run dev:client` | Next.js ready |
| Full app | `npm run dev` | Both services running |

**Most Common Fix:** Use MongoDB Atlas (cloud) instead of local MongoDB - it's faster to set up!
