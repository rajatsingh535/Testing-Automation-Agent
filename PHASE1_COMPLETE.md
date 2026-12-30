# Phase 1 Complete: Setup, Auth & Projects

## ✅ What's Built

### Backend (server.js)
- Express REST API with Socket.IO
- MongoDB connection with Mongoose schemas
- JWT authentication (signup/login)
- Complete CRUD operations for projects
- Database models: User, Project, TestPlan, TestCase, Run, Result, Bug
- Security: Helmet, CORS, rate limiting
- Full project lifecycle management

### Frontend (Next.js)
- App Router structure with React 18
- Tailwind CSS styling
- Authentication pages (login/signup)
- Dashboard with project overview
- Projects list with create/delete functionality
- Protected routes with auth middleware
- Responsive design with loading/error states

### Demo App
- Buggy todo application on port 4000
- 9 intentionally planted bugs for testing
- UI with login, registration, and todo management
- API endpoints with various security flaws

## 🚀 Getting Started

### Prerequisites
1. Install MongoDB:
   ```bash
   # macOS
   brew install mongodb-community
   brew services start mongodb-community
   
   # Or use MongoDB Atlas (cloud)
   # Update MONGODB_URI in .env
   ```

2. Verify MongoDB is running:
   ```bash
   mongosh
   # Should connect successfully
   ```

### Running the Application

1. **Configure environment:**
   ```bash
   # Edit .env and add your LLM API key (optional for Phase 1)
   # Update MONGODB_URI if using cloud MongoDB
   ```

2. **Start the main application:**
   ```bash
   npm run dev
   ```
   
   This starts:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001

3. **Start the demo app (in another terminal):**
   ```bash
   cd demo-app
   npm start
   ```
   
   Demo app: http://localhost:4000

## 🧪 Testing Phase 1

### Manual Testing Steps

1. **Sign Up:**
   - Visit http://localhost:3000
   - Click "Sign up"
   - Create account with email/password
   - Should redirect to dashboard

2. **Create a Project:**
   - Click "Create Project"
   - Fill in:
     - Name: "Demo Todo App Testing"
     - Type: "Web Application (URL)"
     - Target: "http://localhost:4000"
     - Requirements: "Test login, registration, and todo CRUD operations"
   - Click "Create Project"

3. **View Projects:**
   - Should see the project in the list
   - Click "View" to see project details
   - Verify project data is saved

4. **Delete Project:**
   - Click "Delete" on a project
   - Confirm deletion
   - Project should be removed

5. **Logout & Login:**
   - Click "Logout"
   - Login with same credentials
   - Should see your projects persisted

### API Testing

Test the backend directly:

```bash
# Sign up
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'

# Login (copy the token from response)
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Create project (use token from login)
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name":"Test Project",
    "type":"url",
    "target":"http://localhost:4000",
    "requirements":"Test all features"
  }'

# List projects
curl http://localhost:3001/api/projects \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Demo App Testing

Visit http://localhost:4000 and try to find the bugs:

1. **Case-insensitive password:** Login with `admin` / `ADMIN123` (uppercase)
2. **Duplicate usernames:** Register two users with the same username
3. **Todo visibility:** Create todos as different users, see all todos
4. **Long titles:** Create a todo with 1000+ character title
5. **API bugs:** Test the calculator, search, etc.

## 📁 Project Structure

```
testing-automation-agent/
├── src/
│   ├── app/                 # Next.js pages
│   │   ├── login/          # Login page
│   │   ├── signup/         # Signup page
│   │   ├── dashboard/      # Dashboard
│   │   ├── projects/       # Projects list
│   │   ├── layout.js       # Root layout
│   │   ├── page.js         # Home (redirects)
│   │   └── globals.css     # Global styles
│   ├── components/          # React components
│   │   ├── Navbar.js       # Navigation bar
│   │   └── LoadingSpinner.js
│   ├── hooks/              # Custom hooks
│   │   └── useAuth.js      # Authentication hook
│   └── lib/                # Utilities
│       └── api.js          # API client
├── demo-app/               # Demo app with bugs
│   ├── server.js           # Express server
│   ├── public/
│   │   └── index.html      # Todo app UI
│   └── README.md           # Bug documentation
├── server.js               # Main backend server
├── .env                    # Environment variables
├── package.json
└── README.md
```

## 🔧 Database Schema

### Users
- email, password (hashed), name, createdAt

### Projects
- userId, name, description, type, target, requirements, createdAt, updatedAt

### TestPlans (ready for Phase 2)
- projectId, tests[], status, createdAt, updatedAt

### TestCases (ready for Phase 3)
- testPlanId, testId, code, language, filePath, createdAt, updatedAt

### Runs (ready for Phase 3)
- projectId, testPlanId, status, selectedTests, startedAt, completedAt, summary

### Results (ready for Phase 4)
- runId, testId, status, duration, error, logs, artifacts, analysis

### Bugs (ready for Phase 4)
- projectId, resultId, title, description, severity, stepsToReproduce, evidence, status

## ✨ Features Completed

- ✅ User authentication (JWT)
- ✅ Protected routes
- ✅ Project CRUD operations
- ✅ Responsive UI
- ✅ Error handling
- ✅ Loading states
- ✅ Database models for future phases
- ✅ Demo app with 9 planted bugs
- ✅ Security middleware (helmet, CORS, rate limiting)
- ✅ Socket.IO integration (ready for live updates)

## 🎯 Next Steps (Phase 2)

Phase 2 will implement:
- Web crawler to discover pages, forms, buttons
- API endpoint discovery
- AI-powered test plan generation
- Test plan editor (approve/reject/edit tests)
- Priority and category assignment

## 💡 Notes

- MongoDB must be running for the app to work
- LLM API key not required for Phase 1 (will be used in Phase 2+)
- All secrets in .env are masked in logs
- Tests run in isolated sandbox (implemented in Phase 3+)
- Demo app intentionally has bugs - don't fix them!

## 🐛 Troubleshooting

**MongoDB connection error:**
```bash
# Check if MongoDB is running
mongosh

# Or start MongoDB
brew services start mongodb-community
```

**Port already in use:**
```bash
# Kill process on port
lsof -ti:3000 | xargs kill  # Frontend
lsof -ti:3001 | xargs kill  # Backend
lsof -ti:4000 | xargs kill  # Demo app
```

**Can't install dependencies:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## ✅ Ready for Confirmation

Please test the application and confirm:
1. ✅ Sign up and login works
2. ✅ Can create projects
3. ✅ Projects persist in database
4. ✅ Can delete projects
5. ✅ Demo app runs with bugs

Once confirmed, I'll proceed to **Phase 2: Crawler and Test Planning**.
