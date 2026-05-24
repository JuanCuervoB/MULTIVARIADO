export default function Footer() {
  return (
    <footer id="app-footer" className="h-8 bg-slate-200 border-t border-slate-350 flex items-center px-6 justify-between text-[10px] text-slate-500 font-mono shrink-0">
      <div className="flex gap-6">
        <span>ENGINE: v4.2.1-stable</span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> SYSTEM CONNECTED
        </span>
        <span>LATENCY: 14ms</span>
      </div>
      <div>
        <span>© 2026 Predictive Analytics Framework</span>
      </div>
    </footer>
  );
}
