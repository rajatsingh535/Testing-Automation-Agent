# Project Structure

```
testing-automation-agent/
│
├── 📄 Configuration Files
│   ├── package.json              # Main dependencies and scripts
│   ├── package-lock.json         # Dependency lock file
│   ├── .env                      # Environment variables (not in git)
│   ├── .env.example              # Environment template
│   ├── .gitignore                # Git ignore rules
│   ├── next.config.js            # Next.js configuration
│   ├── tailwind.config.js        # Tailwind CSS config
│   ├── postcss.config.js         # PostCSS config
│   └── jest.config.js            # Jest testing config
│
├── 📄 Documentation
│   ├── README.md                 # Main project readme
│   ├── SETUP.md                  # Installation & setup guide
│   ├── PHASE1_COMPLETE.md        # Phase 1 completion details
│   ├── PROJECT_SUMMARY.md        # Comprehensive summary
│   └── STRUCTURE.md              # This file
│
├── 🖥️  Backend (Server)
│   └── server.js                 # Express + MongoDB + Socket.IO
│       ├── Database Connection
│       ├── Schemas (7 models)
│       │   ├── User
│       │   ├── Project
│       │   ├── TestPlan
│       │   ├── TestCase
│       │   ├── Run
│       │   ├── Result
│       │   └── Bug
│       ├── Auth Middleware
│       ├── API Routes
│       │   ├── POST /api/auth/signup
│       │   ├── POST /api/auth/login
│       │   ├── GET  /api/projects
│       │   ├── GET  /api/projects/:id
│       │   ├── POST /api/projects
│       │   ├── PUT  /api/projects/:id
│       │   ├── DELETE /api/projects/:id
│       │   └── GET  /api/health
│       └── Socket.IO Events
│
├── 🎨 Frontend (Next.js)
│   └── src/
│       ├── app/                  # Next.js App Router
│       │   ├── layout.js         # Root layout wrapper
│       │   ├── page.js           # Home (redirects to login/dashboard)
│       │   ├── globals.css       # Global styles + Tailwind
│       │   │
│       │   ├── login/
│       │   │   └── page.js       # Login page
│       │   │
│       │   ├── signup/
│       │   │   └── page.js       # Signup page
│       │   │
│       │   ├── dashboard/
│       │   │   └── page.js       # Dashboard with stats
│       │   │
│       │   └── projects/
│       │       └── page.js       # Projects list + create modal
│       │
│       ├── components/           # Reusable React components
│       │   ├── Navbar.js         # Navigation bar
│       │   └── LoadingSpinner.js # Loading state component
│       │
│       ├── hooks/                # Custom React hooks
│       │   └── useAuth.js        # Authentication context
│       │
│       └── lib/                  # Utilities
│           └── api.js            # API client wrapper
│
└── 🐛 Demo App (Test Target)
    └── demo-app/
        ├── package.json          # Demo app dependencies
        ├── package-lock.json     # Demo app lock file
        ├── README.md             # Bug documentation
        ├── server.js             # Express server with bugs
        │   ├── POST /api/login   # Bug: Case-insensitive password
        │   ├── POST /api/register # Bug: No duplicate check
        │   ├── GET  /api/todos   # Bug: No user filter
        │   ├── POST /api/todos   # Bug: No length validation
        │   ├── PUT  /api/todos/:id # Bug: No ownership check
        │   ├── DELETE /api/todos/:id # Bug: Wrong status code
        │   ├── POST /api/calculate # Bug: Division by zero
        │   ├── GET  /api/users/search # Bug: Injection vulnerable
        │   └── GET  /api/data    # Bug: No rate limiting
        │
        └── public/
            └── index.html        # Todo app UI (380 lines)
```

## File Descriptions

### Root Level

| File | Purpose | Lines |
|------|---------|-------|
| `server.js` | Main backend server | 393 |
| `package.json` | Dependencies & scripts | 45 |
| `.env` | Environment config | 25 |
| `README.md` | Project documentation | 150 |
| `SETUP.md` | Setup instructions | 200 |
| `PHASE1_COMPLETE.md` | Phase 1 details | 400 |
| `PROJECT_SUMMARY.md` | Comprehensive summary | 500 |

### Frontend (`src/`)

| File | Purpose | Lines |
|------|---------|-------|
| `app/layout.js` | Root HTML wrapper | 15 |
| `app/page.js` | Home redirect logic | 20 |
| `app/globals.css` | Tailwind + custom styles | 60 |
| `app/login/page.js` | Login form + logic | 100 |
| `app/signup/page.js` | Signup form + logic | 130 |
| `app/dashboard/page.js` | Dashboard with stats | 150 |
| `app/projects/page.js` | Projects CRUD + modal | 350 |
| `components/Navbar.js` | Navigation component | 50 |
| `components/LoadingSpinner.js` | Loading state | 15 |
| `hooks/useAuth.js` | Auth context & logic | 60 |
| `lib/api.js` | API client wrapper | 100 |

### Demo App (`demo-app/`)

| File | Purpose | Lines |
|------|---------|-------|
| `server.js` | Buggy API server | 260 |
| `public/index.html` | Todo app UI | 380 |
| `README.md` | Bug documentation | 80 |

## Component Hierarchy

```
App (layout.js)
│
├── AuthProvider (useAuth.js)
│   │
│   ├── Home (page.js)
│   │   └── Redirect Logic
│   │
│   ├── Login (login/page.js)
│   │   ├── LoginForm
│   │   └── Error Messages
│   │
│   ├── Signup (signup/page.js)
│   │   ├── SignupForm
│   │   └── Validation
│   │
│   ├── Dashboard (dashboard/page.js)
│   │   ├── Navbar
│   │   ├── Stats Cards
│   │   ├── Recent Projects
│   │   └── LoadingSpinner
│   │
│   └── Projects (projects/page.js)
│       ├── Navbar
│       ├── Project Grid
│       ├── CreateProjectModal
│       │   ├── Form Fields
│       │   └── Type Selector
│       └── LoadingSpinner
```

## Data Flow

```
User Action (Frontend)
    ↓
API Client (lib/api.js)
    ↓
HTTP Request + JWT Token
    ↓
Backend Server (server.js)
    ↓
Auth Middleware (verify JWT)
    ↓
Route Handler (business logic)
    ↓
MongoDB (Mongoose models)
    ↓
Response (JSON)
    ↓
Frontend State Update
    ↓
UI Re-render
```

## Authentication Flow

```
1. User fills signup/login form
   ↓
2. Submit credentials to API
   ↓
3. Backend validates & hashes password
   ↓
4. Generate JWT token (7-day expiration)
   ↓
5. Send token + user data to frontend
   ↓
6. Store token in localStorage
   ↓
7. Redirect to dashboard
   ↓
8. All subsequent requests include token in header
   ↓
9. Backend verifies token on protected routes
```

## Project Creation Flow

```
1. User clicks "Create Project"
   ↓
2. Modal opens with form
   ↓
3. User fills: name, type, target, requirements
   ↓
4. Submit to POST /api/projects
   ↓
5. Backend validates input
   ↓
6. Create MongoDB document with userId
   ↓
7. Return created project
   ↓
8. Frontend adds to project list
   ↓
9. Redirect to project detail page
```

## Technology Stack by Layer

### Frontend Layer
- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18
- **Styling:** Tailwind CSS 3.4
- **State:** React Context (Auth)
- **HTTP:** Fetch API
- **Routing:** Next.js Router

### Backend Layer
- **Runtime:** Node.js
- **Framework:** Express 4.19
- **Database:** MongoDB
- **ODM:** Mongoose 8.4
- **Auth:** JWT + bcrypt
- **Realtime:** Socket.IO 4.7
- **Security:** Helmet, CORS, Rate Limit

### Testing Layer (Future Phases)
- **E2E:** Playwright 1.44
- **Unit:** Jest 29.7
- **API:** Supertest 7.0
- **AI:** LLM API (OpenAI/Anthropic)

## Environment Configuration

```
Development:
- Frontend: http://localhost:3000
- Backend:  http://localhost:3001
- Demo App: http://localhost:4000
- MongoDB:  localhost:27017

Production:
- Frontend: Vercel/Custom domain
- Backend:  VPS/Cloud
- Demo App: N/A (development only)
- MongoDB:  MongoDB Atlas
```

## File Size Statistics

```
Total Files Created: 28
Total Lines of Code: ~3,500
Largest Files:
  1. demo-app/public/index.html (380 lines)
  2. server.js (393 lines)
  3. src/app/projects/page.js (350 lines)
  4. demo-app/server.js (260 lines)
  5. src/app/dashboard/page.js (150 lines)

Dependencies:
  Main App: 513 packages
  Demo App: 72 packages
```

## Ready for Phase 2

Phase 1 structure is complete and organized. Everything is in place for:
- ✅ Authentication
- ✅ Project management
- ✅ Database persistence
- ✅ Demo app for testing

Next phase will add:
- 📡 Web crawler module
- 🤖 AI agent for test planning
- 📝 Test plan editor
- 🔍 Discovery tools
