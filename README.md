# AI Testing Automation Agent

An AI-powered testing automation platform built with Next.js (App Router), TypeScript, Tailwind CSS, Browserbase browser automation, and GitHub integration.

## Features

- **Browser Automation**: Automated UI and E2E test execution powered by Browserbase.
- **AI Test Generation**: Automatically analyze applications and generate comprehensive test steps.
- **GitHub Integration**: Connect GitHub repositories to discover test files and trigger automated runs.
- **Real-time Reports**: Interactive dashboard with pass/fail metrics, step-by-step execution logs, and run history.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Integrations**: OpenAI SDK, Browserbase, GitHub API (simulated in local mode)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/RAJATSINGH31/testing-automation-agent.git
cd testing-automation-agent
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

- `src/app/page.tsx` — Landing page with hero, stats, and features
- `src/app/dashboard/page.tsx` — Dashboard with stats, interactive test runner, and recent runs
- `src/app/api/run-test/route.ts` — API endpoint to simulate UI, API, and E2E test runs
- `src/app/api/github/route.ts` — API endpoint to inspect GitHub repositories for test files
- `src/components/` — Reusable UI components (`Sidebar`, `TestRunner`, `TestCard`)
- `src/lib/` — TypeScript interfaces and mock data
