# AI Testing Automation Agent 🤖

An AI-powered testing automation platform built with Next.js (App Router), TypeScript, Tailwind CSS, Browserbase browser automation, and GitHub integration.

## ✨ Features

- **🌐 Browser Automation**: Automated UI and E2E test execution powered by Browserbase
- **🧠 AI Test Generation**: Automatically analyze applications and generate comprehensive test steps
- **🔗 GitHub Integration**: Connect GitHub repositories to discover test files and trigger automated runs
- **📊 Real-time Reports**: Interactive dashboard with pass/fail metrics, step-by-step execution logs, and run history
- **⚡ Fast & Modern**: Built with Next.js App Router for optimal performance

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI SDK
- **Browser Automation**: Browserbase
- **Integrations**: GitHub API (simulated in local mode)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rajatsingh535/testing-automation-agent.git
cd testing-automation-agent
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (if needed):
```bash
cp .env.example .env.local
# Add your API keys and configuration
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Production Build

Build and start the production server:

```bash
npm run build
npm start
```

## 📁 Project Structure

```
testing-automation-agent/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Landing page with hero, stats, and features
│   │   ├── dashboard/
│   │   │   └── page.tsx                # Dashboard with stats and test runner
│   │   └── api/
│   │       ├── run-test/route.ts       # API endpoint for test execution
│   │       └── github/route.ts         # GitHub repository inspection
│   ├── components/                      # Reusable UI components
│   │   ├── Sidebar.tsx
│   │   ├── TestRunner.tsx
│   │   └── TestCard.tsx
│   └── lib/                            # TypeScript interfaces and mock data
├── public/                             # Static assets
└── package.json
```

## 🎯 Usage

1. **Connect GitHub**: Link your repository to automatically discover test files
2. **Run Tests**: Select test type (UI, API, E2E) and execute automated test runs
3. **View Reports**: Monitor real-time execution and analyze test results
4. **AI Insights**: Leverage AI-generated test recommendations and analysis

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Rajat Singh**
- GitHub: [@rajatsingh535](https://github.com/rajatsingh535)

## 🌟 Show your support

Give a ⭐️ if this project helped you!
