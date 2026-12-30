# Testing Automation Agent - Setup Guide

## Quick Start

### 1. Install MongoDB

**Option A: Local MongoDB (Recommended for development)**

```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0

# Verify installation
mongosh
# Type 'exit' to close
```

**Option B: MongoDB Atlas (Cloud - No local install needed)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster (free tier)
4. Get connection string
5. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/testing-automation-agent
   ```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

The `.env` file is already created with defaults. For Phase 1, only MongoDB is required:

```bash
# Check .env file
cat .env

# MongoDB should be:
MONGODB_URI=mongodb://localhost:27017/testing-automation-agent

# Or your Atlas connection string
```

### 4. Start the Application

**Terminal 1 - Main App:**
```bash
npm run dev
```

This starts:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

**Terminal 2 - Demo App (optional):**
```bash
cd demo-app
npm start
```

Demo app: http://localhost:4000

### 5. Test the Application

1. Open http://localhost:3000
2. Click "Sign up" and create an account
3. Create a new project
4. Try the demo app at http://localhost:4000

## Verification Checklist

Before moving to Phase 2, verify:

- [ ] MongoDB is running (local or Atlas)
- [ ] Main app starts without errors
- [ ] Can sign up and login
- [ ] Can create/view/delete projects
- [ ] Projects persist after logout/login
- [ ] Demo app runs (optional for Phase 1)

## Common Issues

### MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
```bash
# Check if MongoDB is running
pgrep -l mongod

# Start MongoDB
brew services start mongodb-community@7.0

# Or use MongoDB Atlas (cloud option)
```

### Port Already in Use

**Error:** `EADDRINUSE: address already in use`

**Solution:**
```bash
# Kill process on specific port
lsof -ti:3000 | xargs kill  # Frontend
lsof -ti:3001 | xargs kill  # Backend
lsof -ti:4000 | xargs kill  # Demo app

# Or change port in .env
PORT=3002  # Change backend port
```

### Module Not Found

**Error:** `Cannot find module...`

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Project Architecture

### Backend (server.js)
- **Port:** 3001
- **Stack:** Express + Socket.IO + Mongoose
- **Auth:** JWT with bcrypt
- **Database:** MongoDB

### Frontend (Next.js)
- **Port:** 3000
- **Stack:** Next.js 14 + React 18 + Tailwind
- **Features:** Auth, Projects CRUD, Dashboard

### Demo App
- **Port:** 4000
- **Purpose:** Test target with planted bugs
- **Stack:** Express + Vanilla JS

## Environment Variables

Required for Phase 1:
```bash
PORT=3001                    # Backend port
MONGODB_URI=mongodb://...    # MongoDB connection
JWT_SECRET=random-secret     # JWT signing key
```

Required for Phase 2+:
```bash
LLM_PROVIDER=openai         # or anthropic
LLM_API_KEY=sk-...          # Your API key
LLM_MODEL=gpt-4-turbo       # Model name
```

## File Structure

```
testing-automation-agent/
├── src/app/              # Next.js pages (frontend)
├── src/components/       # React components
├── src/hooks/           # Custom hooks (auth, etc.)
├── src/lib/             # API client utilities
├── server.js            # Express backend
├── demo-app/            # Demo app with bugs
│   ├── server.js        # Demo backend
│   └── public/          # Demo frontend
├── .env                 # Environment config
└── package.json         # Dependencies
```

## Development Commands

```bash
# Start both frontend and backend
npm run dev

# Start frontend only
npm run dev:client

# Start backend only
npm run dev:server

# Build for production
npm run build

# Run production
npm start

# Run tests (Phase 3+)
npm test
npm run test:api
npm run test:e2e
```

## Next Steps

After Phase 1 is working:

1. **Phase 2:** Web crawler + AI test planning
2. **Phase 3:** Test generation + execution
3. **Phase 4:** Reports + self-healing
4. **Phase 5:** CI/CD integration

## Support

If you encounter issues:

1. Check MongoDB is running: `pgrep mongod`
2. Verify .env configuration
3. Check console for errors
4. Review logs for specific error messages

Ready to proceed? Confirm Phase 1 is working and I'll start Phase 2!
