import { mockTestRuns } from "@/lib/mockData";
import { TestRun } from "@/lib/types";
import Sidebar from "@/components/Sidebar";
import TestCard from "@/components/TestCard";
import TestRunner from "@/components/TestRunner";
import RepoAnalyzer from "@/components/RepoAnalyzer";
import Link from "next/link";

function StatusBadge({ status }: { status: TestRun["status"] }) {
  const colors: Record<TestRun["status"], string> = {
    passed: "bg-green-500/20 text-green-400 border-green-500/30",
    failed: "bg-red-500/20 text-red-400 border-red-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    running: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border ${colors[status]} capitalize`}>
      {status}
    </span>
  );
}

export default function DashboardPage() {
  const total = mockTestRuns.length;
  const passed = mockTestRuns.filter((r) => r.status === "passed").length;
  const failed = mockTestRuns.filter((r) => r.status === "failed").length;
  const pending = mockTestRuns.filter((r) => r.status === "pending").length;

  const stats = [
    { label: "Total Runs", value: total, color: "text-white", bg: "bg-slate-800" },
    { label: "Passed", value: passed, color: "text-green-400", bg: "bg-green-900/20" },
    { label: "Failed", value: failed, color: "text-red-400", bg: "bg-red-900/20" },
    { label: "Pending", value: pending, color: "text-yellow-400", bg: "bg-yellow-900/20" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
          <p className="text-slate-400 text-sm">Overview of your automated test runs</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className={`${s.bg} border border-white/10 rounded-xl p-5`}>
              <div className={`text-3xl font-extrabold ${s.color}`}>{s.value}</div>
              <div className="text-sm text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Interactive Test Runner */}
        <RepoAnalyzer />
        <TestRunner />

        {/* Recent Test Runs Table */}
        <div className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden mb-10">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h2 className="font-semibold">Recent Test Runs</h2>
            <Link
              href="/"
              className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-500 text-xs uppercase border-b border-white/5">
                  <th className="text-left px-6 py-3">Test Name</th>
                  <th className="text-left px-6 py-3">Type</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">Duration</th>
                  <th className="text-left px-6 py-3">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {mockTestRuns.map((run) => (
                  <tr
                    key={run.id}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors"
                  >
                    <td className="px-6 py-3 font-medium">{run.name}</td>
                    <td className="px-6 py-3 text-slate-400">{run.testType}</td>
                    <td className="px-6 py-3">
                      <StatusBadge status={run.status} />
                    </td>
                    <td className="px-6 py-3 text-slate-400">{run.duration}s</td>
                    <td className="px-6 py-3 text-slate-500 text-xs">
                      {new Date(run.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Test Cards Grid */}
        <h2 className="font-semibold mb-4">Recent Runs (Card View)</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockTestRuns.slice(0, 6).map((run) => (
            <TestCard key={run.id} run={run} />
          ))}
        </div>
      </main>
    </div>
  );
}
