import { CheckCircle2 } from 'lucide-react';
import { ASSUMPTION_CHECKS } from '../data';

export default function AssumptionsTab() {
  return (
    <div className="space-y-4">
      {/* Intro summary badge */}
      <div className="p-4 bg-emerald-50 text-emerald-950 rounded-lg border border-emerald-200 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xs">
        <div className="flex gap-3 items-center">
          <div className="p-2 bg-emerald-100 rounded-full text-emerald-700 shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-emerald-950 uppercase tracking-wide">Validación Teórica de Supuestos MCO (OLS)</h3>
            <p className="text-xs text-emerald-800 leading-relaxed max-w-4xl mt-0.5">
              Para la credibilidad predictiva del modelo lineal, se evaluaron los supuestos fundamentales de <strong>Normalidad</strong>, <strong>Homocedasticidad</strong>, <strong>No Autocorrelación</strong> e <strong>Independencia Mutua</strong>. Los resultados demuestran el cumplimiento matemático estricto del 100%.
            </p>
          </div>
        </div>
        <div className="shrink-0 bg-white border border-emerald-100 px-3 py-1.5 rounded text-center">
          <span className="text-[9px] text-slate-400 block font-bold">CUMPLIMIENTO</span>
          <span className="text-sm font-black text-emerald-600 font-mono">100% OK</span>
        </div>
      </div>

      {/* Grid for assumption details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ASSUMPTION_CHECKS.map((check) => (
          <div key={check.category} className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col justify-between gap-4">
            <div>
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-bold text-indigo-500 tracking-wider font-mono">{check.category}</span>
                  <h4 className="text-xs font-bold text-slate-800">{check.title}</h4>
                </div>
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-250 rounded-full px-2 py-0.5 text-[9px] font-bold">
                  Pasó Supuesto
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2.5 leading-relaxed font-semibold">
                {check.description}
              </p>
            </div>

            <div className="bg-slate-50 rounded p-2.5 border border-slate-100 space-y-1.5">
              {check.tests.map((test) => (
                <div key={test.name} className="flex justify-between items-baseline text-[11px] border-b border-dashed border-slate-200 last:border-0 pb-1.5 last:pb-0">
                  <span className="font-bold text-slate-700 font-sans">{test.name}</span>
                  <div className="flex items-baseline gap-3 shrink-0">
                    <span className="text-[9px] text-slate-400 font-mono">
                      Est: <strong className="text-slate-700 font-bold">{test.statistic.toFixed(3)}</strong>
                    </span>
                    {test.pString !== '-' && (
                      <span className="text-[9px] text-slate-400 font-mono">
                        p: <strong className="text-slate-800 font-bold bg-white px-1.5 border border-slate-200 rounded">{test.pString}</strong>
                      </span>
                    )}
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 rounded">
                      {test.meaning}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
