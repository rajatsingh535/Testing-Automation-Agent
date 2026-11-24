"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Test Runs", href: "/dashboard#runs", icon: "🧪" },
  { label: "GitHub", href: "/dashboard#github", icon: "🐙" },
  { label: "Reports", href: "/dashboard#reports", icon: "📈" },
  { label: "Settings", href: "/dashboard#settings", icon: "⚙️" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 border-r border-white/10 min-h-screen flex flex-col p-5 shrink-0">
      <Link href="/" className="flex items-center gap-2 font-bold text-lg text-white mb-8 px-2">
        <span className="text-purple-400">⚡</span>
        <span>TestAgent</span>
      </Link>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-white/10 text-xs text-slate-500 px-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          <span>Browserbase Connected</span>
        </div>
      </div>
    </aside>
  );
}
