# Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Install MongoDB

**Option A - Local (Recommended for Development):**
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

**Option B - Cloud (No Installation):**
1. Sign up at https://www.mongodb.com/cloud/atlas (free tier)
2. Create a cluster
3. Get connection string
4. Update `.env`: `MONGODB_URI=mongodb+srv://...`

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the App
```bash
# Option 1: Use start script (recommended)
./start.sh

# Option 2: Manual start
npm run dev
```

## 🎯 Access the App

- **Main Application:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **Demo App (optional):** http://localhost:4000

### First Time Setup

1. Go to http://localhost:3000
2. Click "Sign up"
3. Create account: 
   - Name: Your Name
   - Email: your@email.com
   - Password: (minimum 6 characters)
4. You'll be redirected to the dashboard
5. Click "Create Project" to start

## 📱 Create Your First Project

1. Click **"Create Project"** button
2. Fill in the form:
   - **Name:** "My Test Project"
   - **Description:** "Testing my web app"
   - **Type:** Select "Web Application (URL)"
   - **Target:** "http://localhost:4000" (or your app URL)
   - **Requirements:** "Test login, registration, and todo features"
3. Click **"Create Project"**
4. Your project is ready!

## 🐛 Test with Demo App

The demo app is a buggy todo application perfect for testing.

### Start Demo App
```bash
# In a new terminal
cd demo-app
npm start
```

Visit http://localhost:4000

### Default Login
- **Username:** admin
- **Password:** admin123

### Try Finding These Bugs
1. Login with uppercase password: `ADMIN123` (works, but shouldn't)
2. Create two accounts with same username (allows duplicates)
3. Create extremely long todo titles (no validation)
4. Test the calculator API: division by zero crashes

## 🛠️ Commands

```bash
# Start everything
npm run dev              # Main app (frontend + backend)
cd demo-app && npm start # Demo app

# Individual services
npm run dev:client       # Frontend only
npm run dev:server       # Backend only

# Production
npm run build           # Build Next.js
npm start              # Production mode

# Testing (Phase 3+)
npm test               # Run all tests
npm run test:api       # API tests only
npm run test:e2e       # E2E tests only
```

## 🔧 Troubleshooting

### MongoDB Connection Failed
```bash
# Check if running
pgrep mongod

# Start MongoDB
brew services start mongodb-community@7.0

# Or use MongoDB Atlas (cloud option)
```

### Port Already in Use
```bash
# Kill processes on ports
lsof -ti:3000 | xargs kill  # Frontend
lsof -ti:3001 | xargs kill  # Backend
lsof -ti:4000 | xargs kill  # Demo app
```

### Cannot Find Module
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Demo App Not Working
```bash
cd demo-app
npm install
npm start
```

## 📊 What's Working (Phase 1)

- ✅ User signup and login
- ✅ JWT authentication
- ✅ Create/view/delete projects
- ✅ MongoDB persistence
- ✅ Responsive UI
- ✅ Protected routes
- ✅ Demo app with 9 bugs

## 🎯 Coming Next (Phase 2)

Phase 2 will add:
- 🕷️ Web crawler to discover pages
- 🔍 Form and button detection
- 📋 AI-powered test plan generation
- ✏️ Test plan editor
- 🏷️ Priority and category assignment

## 📚 Documentation

- **README.md** - Main documentation
- **SETUP.md** - Detailed setup instructions
- **PHASE1_COMPLETE.md** - Phase 1 details
- **PROJECT_SUMMARY.md** - Comprehensive overview
- **STRUCTURE.md** - File structure
- **demo-app/README.md** - Demo app bugs

## 💡 Tips

1. **Keep MongoDB running** while using the app
2. **Use the demo app** at localhost:4000 as your first test target
3. **Check the console** for helpful error messages
4. **Data persists** - your projects are saved in MongoDB
5. **JWT tokens** last 7 days, then you need to login again

## ✅ Verification Checklist

Before moving to Phase 2, verify:

- [ ] MongoDB is installed and running
- [ ] Main app starts without errors (npm run dev)
- [ ] Can access http://localhost:3000
- [ ] Can sign up and create account
- [ ] Can login with credentials
- [ ] Can create a project
- [ ] Project appears in list
- [ ] Can logout and login again
- [ ] Projects persist (still there after login)
- [ ] Can delete a project
- [ ] Demo app runs (optional but recommended)

## 🚦 System Status Check

```bash
# Check MongoDB
pgrep -l mongod

# Check if ports are free
lsof -i:3000  # Should be empty or show Next.js
lsof -i:3001  # Should be empty or show Express
lsof -i:4000  # Should be empty or show demo app

# Check Node version (need 18+)
node --version

# Check npm version
npm --version
```

## 🆘 Get Help

If something isn't working:

1. **Check MongoDB** is running: `pgrep mongod`
2. **Check logs** in the terminal where you ran `npm run dev`
3. **Check .env file** exists and has correct values
4. **Try clean install:** `rm -rf node_modules && npm install`
5. **Review SETUP.md** for detailed instructions

## 🎉 You're Ready!

Once everything is working:
1. Create a few test projects
2. Explore the UI
3. Test the demo app
4. Confirm Phase 1 is working
5. Ready for Phase 2!

---

**Next:** Confirm Phase 1 works and I'll start building Phase 2 (Crawler & Test Planning)
