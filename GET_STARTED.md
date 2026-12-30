# 🚀 Get Started in 2 Minutes

## The Issue

MongoDB is not running. You have two options:

## ✨ Option 1: MongoDB Atlas (Recommended - 2 Minutes)

**No installation needed! Use cloud MongoDB:**

### Step-by-Step:

1. **Sign up** (30 seconds):
   - Visit: https://mongodb.com/cloud/atlas/register
   - Use Google/GitHub or email to sign up

2. **Create free cluster** (1 minute):
   - Click "Build a Database"
   - Choose **"M0 FREE"** (forever free)
   - Click "Create"

3. **Create user** (30 seconds):
   - Username: `testuser`
   - Click "Autogenerate Secure Password" → **COPY THE PASSWORD**
   - Click "Create User"

4. **Allow access** (20 seconds):
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Click "Confirm"

5. **Get connection string** (20 seconds):
   - Click "Connect" button
   - Choose "Drivers"
   - **Copy** the connection string

6. **Update .env file**:
   ```bash
   # Open .env in your text editor
   # Find the MONGODB_URI line and replace it with:
   
   MONGODB_URI=mongodb+srv://testuser:YOUR_PASSWORD_HERE@cluster0.xxxxx.mongodb.net/testing-automation-agent?retryWrites=true&w=majority
   
   # Replace YOUR_PASSWORD_HERE with the password you copied
   # Keep /testing-automation-agent before the ?
   ```

7. **Start the app**:
   ```bash
   npm run dev
   ```

8. **Open browser**: http://localhost:3000

**Done! ✨**

---

## 🔧 Option 2: Install MongoDB Locally (5 Minutes)

**If you prefer running MongoDB on your Mac:**

```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB
brew services start mongodb-community@7.0

# Verify it's running
pgrep -l mongod
# Should show a process ID and "mongod"

# Start the app
npm run dev

# Open browser
open http://localhost:3000
```

---

## 🧪 Test Your Setup

Before starting the app, verify everything is ready:

```bash
npm run test-setup
```

If you see ✅ for all checks, you're good to go!

---

## 📱 Using the App

Once `npm run dev` is running:

1. **Visit**: http://localhost:3000

2. **Sign up**:
   - Click "Sign up"
   - Enter any email/name/password
   - You'll be logged in automatically

3. **Create a project**:
   - Click "Create Project"
   - Name: "My Test Project"
   - Type: "Web Application (URL)"
   - Target: "http://localhost:4000" (demo app)
   - Click "Create Project"

4. **View your dashboard**:
   - See your projects
   - View statistics
   - Manage projects

---

## 🐛 Test the Demo App (Optional)

The demo app has intentional bugs for testing:

```bash
# In a new terminal
cd demo-app
npm start
```

Visit http://localhost:4000 and try:
- Login: `admin` / `admin123`
- Try uppercase password: `ADMIN123` (bug: works but shouldn't!)
- Create todos
- Find other bugs

---

## ❓ Still Not Working?

### Quick Diagnosis:

```bash
# Run the setup test
npm run test-setup

# This will tell you exactly what's wrong
```

### Common Issues:

**"MongoDB connection failed"**
→ Use MongoDB Atlas (Option 1 above) - it's faster!

**"Port already in use"**
```bash
lsof -ti:3000 | xargs kill
lsof -ti:3001 | xargs kill
```

**"Module not found"**
```bash
rm -rf node_modules
npm install
```

---

## 📚 More Help

- **TROUBLESHOOTING.md** - Detailed fixes for all issues
- **QUICK_START.md** - Complete guide
- **README.md** - Full documentation

---

## 🎯 Recommended: MongoDB Atlas

**Why we recommend Atlas:**
- ✅ No installation needed
- ✅ Works immediately
- ✅ Free forever (M0 tier)
- ✅ Automatic backups
- ✅ Better for learning
- ✅ Same connection you'd use in production

**Local MongoDB is good for:**
- Offline development
- Advanced configuration
- Learning MongoDB internals

**Choose Atlas if:**
- You want to start NOW
- First time using MongoDB
- Don't want to install locally
- Want production-like setup

---

## ✨ Next Steps

After you get the app running:

1. ✅ **Phase 1 is complete!**
   - Auth system works
   - Projects CRUD works
   - Database persists data

2. **Test these features:**
   - Sign up / Login
   - Create projects
   - View dashboard
   - Logout and login again

3. **Confirm it works:**
   - Tell me "Phase 1 works!"
   - I'll start building Phase 2

4. **Phase 2 will add:**
   - Web crawler
   - AI test planning
   - Test plan editor
   - Discovery tools

---

## 🚀 TL;DR - Fastest Path

```bash
# 1. Use MongoDB Atlas (2 minutes)
#    https://mongodb.com/cloud/atlas/register
#    Get connection string, update .env

# 2. Test setup
npm run test-setup

# 3. Start app
npm run dev

# 4. Open browser
#    http://localhost:3000

# 5. Sign up and create a project
```

**That's it! You're ready to test Phase 1.**
