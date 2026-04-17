import { Terminal } from "lucide-react";

export function SystemStatus() {
  return (
    <footer className="w-full border-t border-white/10 bg-transparent py-6 mt-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-4">
          <span className="flex items-center gap-2 text-slate-400">
            <Terminal className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]"></span>
            </span>
            STATUS: ONLINE
          </span>
          <span className="hidden md:block opacity-50">/</span>
          <span>Next.js 15</span>
          <span className="hidden md:block opacity-50">/</span>
          <span>Prisma 6</span>
          <span className="hidden md:block opacity-50">/</span>
          <span>PostgreSQL</span>
        </div>
        <div className="text-center md:text-right">
          <span className="opacity-60">LAST_DEPLOYED: </span> 
          <span className="text-slate-400">2026-04-17 11:30:24 UTC</span>
        </div>
      </div>
    </footer>
  );
}
