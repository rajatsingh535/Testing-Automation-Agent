'use client';

import { Bot, Sparkles, Zap, Shield, TrendingUp, Code2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { SiteHeader } from '@/components/ui/SiteHeader';
import { FeatureCard } from './FeatureCard';
import { DemoSection } from './DemoSection';

const FEATURES = [
  {
    icon: Bot,
    title: 'AI-Powered Test Planning',
    description: 'Analyzes your app and generates comprehensive test plans covering positive, negative, edge, and boundary cases.',
  },
  {
    icon: Sparkles,
    title: 'Self-Healing Tests',
    description: 'Automatically repairs broken selectors and updates tests when your UI changes. Never weaken assertions.',
  },
  {
    icon: Zap,
    title: 'Multi-Framework Support',
    description: 'Generates Playwright for E2E, Jest for units, and Supertest for APIs. All from plain English requirements.',
  },
  {
    icon: Shield,
    title: 'Smart Failure Analysis',
    description: 'Classifies failures as app bugs, test bugs, flaky tests, or environment issues. AI explains why.',
  },
  {
    icon: TrendingUp,
    title: 'Intelligent Reports',
    description: 'Get actionable insights with AI-generated summaries, coverage metrics, and regression detection.',
  },
  {
    icon: Code2,
    title: 'CI/CD Ready',
    description: 'GitHub Actions integration, automatic issue creation, and CLI command for seamless deployment.',
  },
];

const STATS = [
  { value: '10x', label: 'Faster Test Creation' },
  { value: '95%', label: 'Test Coverage' },
  { value: '80%', label: 'Maintenance Reduction' },
];

export function HomePage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Animated background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_50%_30%,black_40%,transparent_80%)]"
      />
      
      <SiteHeader />

      <main className="relative">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 mb-8">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Testing Automation</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6">
            Ship Quality Code
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              10x Faster
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-xl text-gray-600 mb-10">
            Give us your app URL or repository. Our AI agent plans comprehensive tests, 
            writes them, runs them, and even fixes broken tests automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => router.push('/signup')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-blue-700 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Started Free
              <Zap className="h-5 w-5" />
            </button>
            <button
              onClick={() => router.push('/login')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gray-300 px-8 py-4 text-lg font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
            >
              Sign In
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3 max-w-3xl mx-auto">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-blue-600">{stat.value}</div>
                <div className="mt-2 text-sm font-medium text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Demo Section */}
        <DemoSection />

        {/* Features Grid */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Modern Testing
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From discovery to deployment, our AI agent handles the entire testing lifecycle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-gradient-to-b from-gray-50 to-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-600">
                Four simple steps to comprehensive test coverage
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Add Your App',
                  description: 'Paste a URL, repository, or OpenAPI spec. Tell us what to test in plain English.',
                },
                {
                  step: '02',
                  title: 'AI Plans Tests',
                  description: 'Our agent crawls your app, analyzes the structure, and generates a comprehensive test plan.',
                },
                {
                  step: '03',
                  title: 'Review & Run',
                  description: 'Edit and approve the test plan. Click run to execute all tests with live progress tracking.',
                },
                {
                  step: '04',
                  title: 'Get Insights',
                  description: 'View detailed reports, failure analysis, and bug reports. Tests self-heal automatically.',
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="text-6xl font-bold text-blue-100 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-20 shadow-2xl">
            <div className="relative z-10 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Automate Your Testing?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join developers who ship faster and sleep better with AI-powered test automation.
              </p>
              <button
                onClick={() => router.push('/signup')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-all hover:scale-105 shadow-lg"
              >
                Start Testing Now
                <Zap className="h-5 w-5" />
              </button>
            </div>
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p>© 2024 Testing Automation Agent. Built with Next.js, Express, and AI.</p>
            <p className="mt-2">
              Phase 1 Complete ·{' '}
              <a
                href="https://github.com/rajatsingh535/Testing-Automation-Agent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700"
              >
                View on GitHub
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
