"use client";
import { useState } from "react";

type Result = { repo: { fullName: string; sourceFiles: number; testFiles: string[]; testCount: number } };
export default function RepoAnalyzer() {
  const [repoUrl, setRepoUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  async function analyze(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setResult(null);
    try {
      const response = await fetch("/api/github", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ repoUrl }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Repository analysis failed.");
      setResult(data);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not analyze repository."); }
    finally { setBusy(false); }
  }
  return <section className="mb-8 rounded-2xl border border-white/10 bg-slate-900 p-6">
    <h2 className="text-lg font-semibold">Analyze a GitHub repository</h2>
    <p className="mt-1 mb-4 text-sm text-slate-400">Read a public repository’s file tree and find existing test files.</p>
    <form onSubmit={analyze} className="flex flex-col gap-3 sm:flex-row">
      <input aria-label="GitHub repository URL" required type="url" value={repoUrl} onChange={e => setRepoUrl(e.target.value)} placeholder="https://github.com/owner/repo" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950 px-4 py-2.5 text-sm" />
      <button disabled={busy} className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-medium disabled:opacity-50">{busy ? "Analyzing…" : "Analyze repo"}</button>
    </form>
    {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
    {result && <div className="mt-4 rounded-xl border border-white/10 bg-slate-950 p-4 text-sm">
      <p className="font-medium">{result.repo.fullName}</p><p className="mt-1 text-slate-400">{result.repo.sourceFiles} source files · {result.repo.testCount} existing test files</p>
      {result.repo.testFiles.length > 0 && <ul className="mt-3 max-h-40 space-y-1 overflow-auto font-mono text-xs text-slate-300">{result.repo.testFiles.map(file => <li key={file}>{file}</li>)}</ul>}
      {result.repo.testFiles.length === 0 && <p className="mt-2 text-slate-400">No existing test files found in the repository tree.</p>}
    </div>}
  </section>;
}
