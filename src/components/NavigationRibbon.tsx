import { Calculator, BarChart3, ShieldCheck, BookOpen } from 'lucide-react';

interface NavigationRibbonProps {
  activeTab: 'calculator' | 'coefficients' | 'assumptions' | 'descriptives';
  setActiveTab: (tab: 'calculator' | 'coefficients' | 'assumptions' | 'descriptives') => void;
}

export default function NavigationRibbon({ activeTab, setActiveTab }: NavigationRibbonProps) {
  return (
    <div id="navigation-ribbon" className="bg-white border-b border-slate-200 px-6 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
      <div id="nav-tabs" className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-lg">
        <button
          id="tab-calculator"
          onClick={() => setActiveTab('calculator')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
            activeTab === 'calculator'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          Simulador
        </button>
        <button
          id="tab-coefficients"
          onClick={() => setActiveTab('coefficients')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
            activeTab === 'coefficients'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          Coeficientes
        </button>
        <button
          id="tab-assumptions"
          onClick={() => setActiveTab('assumptions')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
            activeTab === 'assumptions'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Supuestos
        </button>
        <button
          id="tab-descriptives"
          onClick={() => setActiveTab('descriptives')}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
            activeTab === 'descriptives'
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Descriptivos
        </button>
      </div>

      {/* Global Statistics Indicators */}
      <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
        <div className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-600">
          <span className="font-bold text-slate-400 mr-1">R² ADJ:</span>
          <span className="font-black text-indigo-600">0.769</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-600">
          <span className="font-bold text-slate-400 mr-1">N:</span>
          <span className="font-black text-slate-800">550</span>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 rounded px-2 py-1 text-emerald-800 flex items-center gap-1.5 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          MODELO SUPUESTOS 100% OK
        </div>
      </div>
    </div>
  );
}
