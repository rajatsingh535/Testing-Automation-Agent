import { TestRun } from "@/lib/types";

interface TestCardProps {
  run: TestRun;
}

export default function TestCard({ run }: TestCardProps) {
  const badgeStyles: Record<TestRun["status"], string> = {
    passed: "bg-green-500/20 text-green-400 border-green-500/30",
    failed: "bg-red-500/20 text-red-400 border-red-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    running: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };

  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-5 hover:border-purple-500/30 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-white text-sm leading-snug">{run.name}</h3>
        <span
          className={`text-xs px-2.5 py-0.5 rounded-full border capitalize shrink-0 ${
            badgeStyles[run.status]
          }`}
        >
          {run.status}
        </span>
      </div>

      <p className="text-xs text-slate-400 truncate mb-4">{run.url}</p>

      <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-white/5">
        <span className="bg-white/5 text-slate-300 px-2 py-0.5 rounded">{run.testType}</span>
        <span>{run.duration}s</span>
        <span>{new Date(run.timestamp).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
