import Link from "next/link";

const features = [
  {
    icon: "🌐",
    title: "Browser Automation",
    description:
      "Automate end-to-end browser tests with Browserbase integration. Record, replay, and validate user flows automatically.",
  },
  {
    icon: "🤖",
    title: "AI Test Generation",
    description:
      "Let AI analyze your codebase and automatically generate comprehensive test suites covering edge cases.",
  },
  {
    icon: "🐙",
    title: "GitHub Integration",
    description:
      "Connect your GitHub repos and trigger tests on every push, PR, or merge. Full CI/CD pipeline support.",
  },
  {
    icon: "📊",
    title: "Real-time Reports",
    description:
      "Get instant, beautiful test reports with pass/fail stats, screenshots, and actionable insights.",
  },
];

const stats = [
  { label: "Tests Run", value: "1.2M+" },
  { label: "Success Rate", value: "99.3%" },
  { label: "Avg Duration", value: "< 2 min" },
  { label: "Repos Connected", value: "5,000+" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <div className="flex items-center gap-2 font-bold text-xl">
          <span className="text-purple-400">⚡</span>
          <span>TestAgent</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-300">
          <Link href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </Link>
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <Link
            href="/dashboard"
            className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-8 py-24">
        <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
          Powered by AI + Browserbase
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          AI Testing{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Automation Agent
          </span>
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mb-10">
          The world&apos;s most advanced AI-powered testing platform. Automate browser tests, generate
          test suites, and integrate with GitHub — all in one place.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href="/dashboard"
            className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3 rounded-xl transition-all shadow-lg shadow-purple-900/50 hover:shadow-purple-800/50"
          >
            Start Testing →
          </Link>
          <a
            href="#features"
            className="border border-white/20 hover:border-white/40 text-white px-8 py-3 rounded-xl transition-colors"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold text-purple-300">{stat.value}</div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Everything you need to test smarter
          </h2>
          <p className="text-slate-400 text-center mb-14 max-w-xl mx-auto">
            Combine the power of AI, browser automation, and GitHub to ship with confidence.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors"
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8 text-center">
        <div className="max-w-2xl mx-auto bg-gradient-to-r from-purple-900/60 to-pink-900/60 border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to automate your tests?</h2>
          <p className="text-slate-300 mb-8">
            Join thousands of developers who trust TestAgent to ship better software faster.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-purple-600 hover:bg-purple-500 text-white font-semibold px-10 py-4 rounded-xl transition-colors text-lg"
          >
            Start Testing Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} TestAgent. Built with Next.js, AI & Browserbase.
      </footer>
    </div>
  );
}
