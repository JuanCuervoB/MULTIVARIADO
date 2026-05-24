export default function Header() {
  return (
    <header id="app-header" className="h-14 bg-slate-900 text-white flex items-center justify-between px-6 shrink-0 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center shrink-0 shadow-inner">
          <span className="font-extrabold text-xs text-white">Σ</span>
        </div>
        <div>
          <h1 className="text-sm sm:text-lg font-bold tracking-tight uppercase">
            Simulador Estadístico <span className="text-slate-400 font-normal">/ Gasto Anual (annual_spending)</span>
          </h1>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <span className="hidden md:inline-block text-[10px] bg-slate-800 px-3 py-1 rounded-full border border-slate-700 text-slate-300 font-mono font-bold">
          Modelo Activo: OLS_REGR_550
        </span>
        <div className="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center font-bold text-[10px] text-indigo-400">
          MCO
        </div>
      </div>
    </header>
  );
}
