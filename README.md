# Testing Automation Agent

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/rajatsingh535/Testing-Automation-Agent)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Phase](https://img.shields.io/badge/Phase-1%20Complete-success)](PHASE1_COMPLETE.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

An AI-powered testing automation platform that takes a web app URL or code repository, plans tests, writes them, runs them, fixes broken tests, and reports bugs.

**Status:** ✅ Phase 1 Complete - Auth, Projects & Demo App Ready  
**Repository:** https://github.com/rajatsingh535/Testing-Automation-Agent

## Tech Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: Node.js, Express REST API
- **Database**: MongoDB with Mongoose
- **Testing**: Playwright (UI), Jest (unit), Supertest (API)
- **AI**: LLM API with tool calling
- **Live Updates**: Socket.IO

## Features

### Phase 1 (Current)
- ✅ Authentication (signup/login with JWT)
- ✅ Project management (create, view, delete)
- ✅ Support for web apps, repositories, and APIs

### Upcoming Phases
- Phase 2: Web crawler and test planning
- Phase 3: Test generation and execution
- Phase 4: Reports, failure analysis, and self-healing
- Phase 5: CI/CD integration and polish

## Setup

### Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud)
- LLM API key (OpenAI, Anthropic, or compatible)

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd testing-automation-agent
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A secure random string
- `LLM_PROVIDER`: openai or anthropic
- `LLM_API_KEY`: Your LLM API key
- `LLM_MODEL`: Model to use (e.g., gpt-4-turbo-preview, claude-3-opus-20240229)

4. Install Playwright browsers:
```bash
npx playwright install
```

### Running the Application

Development mode (with hot reload):
```bash
npm run dev
```

This starts:
- Next.js frontend on http://localhost:3000
- Express backend on http://localhost:3001

Production mode:
```bash
npm run build
npm start
```

## Project Structure

```
testing-automation-agent/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── login/
│   │   ├── signup/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   └── globals.css
│   ├── components/       # React components
│   ├── hooks/           # Custom React hooks
│   └── lib/             # API client and utilities
├── server.js            # Express server and MongoDB models
├── .env.example         # Environment template
└── package.json
```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

### Projects
- `GET /api/projects` - List projects
- `GET /api/projects/:id` - Get project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Development

Run tests:
```bash
npm test
```

Run API tests:
```bash
npm run test:api
```

Run E2E tests:
```bash
npm run test:e2e
```

## License

MIT
