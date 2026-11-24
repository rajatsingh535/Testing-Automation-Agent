"use client";

import { useState } from "react";
import { TestStep, TestType } from "@/lib/types";

interface RunTestResponse {
  testId: string;
  status: "passed" | "failed";
  testType: string;
  url: string;
  steps: TestStep[];
  result: {
    total: number;
    passed: number;
    failed: number;
    duration: number;
    timestamp: string;
  };
}

export default function TestRunner() {
  const [url, setUrl] = useState("https://example.com");
  const [testType, setTestType] = useState<TestType>("UI");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<RunTestResponse | null>(null);

  async function handleRunTest(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOutput(null);

    try {
      const res = await fetch("/api/run-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, testType }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to run test");
      } else {
        setOutput(data);
      }
    } catch {
      setError("Network error while running test");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 mb-10">
      <h2 className="font-semibold text-lg mb-4">Run Automated Test</h2>
      <form onSubmit={handleRunTest} className="flex flex-col md:flex-row gap-3">
        <input
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://your-app.com"
          className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
        />
        <select
          value={testType}
          onChange={(e) => setTestType(e.target.value as TestType)}
          className="bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
        >
          <option value="UI">UI Test</option>
          <option value="API">API Test</option>
          <option value="E2E">E2E Test</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shrink-0"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Running...
            </>
          ) : (
            "Run Test"
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      {output && (
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <span
                className={`text-xs px-2.5 py-1 rounded-full border font-medium uppercase ${
                  output.status === "passed"
                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                    : "bg-red-500/20 text-red-400 border-red-500/30"
                }`}
              >
                {output.status}
              </span>
              <span className="text-xs text-slate-400 font-mono">{output.testId}</span>
            </div>
            <div className="text-xs text-slate-400">
              {output.result.passed}/{output.result.total} passed · {output.result.duration}ms
            </div>
          </div>

          <ul className="space-y-2">
            {output.steps.map((step) => (
              <li
                key={step.id}
                className="flex items-center justify-between bg-slate-950/60 border border-white/5 rounded-lg px-4 py-2.5 text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className={step.status === "passed" ? "text-green-400" : "text-red-400"}>
                    {step.status === "passed" ? "✓" : "✗"}
                  </span>
                  <div>
                    <div className="text-slate-200">{step.name}</div>
                    {step.error && <div className="text-xs text-red-400 mt-0.5">{step.error}</div>}
                  </div>
                </div>
                <span className="text-xs text-slate-500">{step.duration}ms</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
