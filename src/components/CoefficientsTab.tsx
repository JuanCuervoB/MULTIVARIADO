import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, X } from 'lucide-react';
import { COEFFICIENTS } from '../data';

export default function CoefficientsTab() {
  const [selectedCoef, setSelectedCoef] = useState<string | null>(null);

  const selectedCoefData = useMemo(() => {
    if (!selectedCoef) return null;
    return COEFFICIENTS.find(c => c.predictor === selectedCoef) || null;
  }, [selectedCoef]);

  return (
    <div className="space-y-4">
      {/* Intro summary card */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Estimadores de Parámetros (β) y Significancia</h3>
          <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
            Listado oficial de los estimadores puntuales obtenidos por mínimos cuadrados. Todos los coeficientes seleccionados son significativos en grado extremo (<strong className="text-indigo-600">p &lt; 0.05</strong>). Haga clic en cualquier variable para desplegar un análisis predictivo detallado.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center shrink-0 min-w-[10rem]">
          <span className="text-[9px] font-extrabold text-slate-400 block uppercase">R-CUADRADO AJUSTADO</span>
          <span className="text-2xl font-black text-indigo-700 font-mono">76.9%</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">Explicabilidad robusta</span>
        </div>
      </div>

      {/* Main Coefficients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Table side (8 Columns) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden flex flex-col">
          <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Matriz de Estimadores de Coeficientes</span>
            <span className="text-[9px] font-mono text-slate-400">Total N=550</span>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                  <th className="p-3">Variable Predictores (X)</th>
                  <th className="p-3 text-right">Estimador (β)</th>
                  <th className="p-3 text-right">Error Est. (SE)</th>
                  <th className="p-3 text-right">Estadístico t</th>
                  <th className="p-3 text-right">Valor p</th>
                  <th className="p-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COEFFICIENTS.map((coef, idx) => (
                  <tr
                    key={coef.predictor}
                    onClick={() => setSelectedCoef(coef.predictor)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}`}
                  >
                    <td className="p-3">
                      <div className="flex flex-col">
                        <span className="font-sans font-extrabold text-slate-800 text-xs flex items-center gap-1.5 leading-tight">
                          {coef.label}
                          {coef.predictor === 'Intercept' ? (
                            <span className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[8px] font-bold">Base</span>
                          ) : coef.estimate > 100 ? (
                            <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded text-[8px] font-black">Alto Peso</span>
                          ) : null}
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono mt-0.5">{coef.predictor}</span>
                      </div>
                    </td>
                    <td className="p-3 text-right font-bold text-indigo-700 text-xs">
                      {coef.estimate > 0 ? '+' : ''}{coef.estimate.toFixed(3)}
                    </td>
                    <td className="p-3 text-right text-slate-500 text-[11px]">{coef.se.toFixed(4)}</td>
                    <td className="p-3 text-right text-slate-600 text-[11px] font-bold">{coef.tStat.toFixed(2)}</td>
                    <td className="p-3 text-right text-slate-900 font-bold">
                      {coef.pString === '< .001' ? (
                        <span className="text-emerald-600">{coef.pString}</span>
                      ) : (
                        coef.pString
                      )}
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold px-2 py-0.5 rounded transition-colors">
                        Detalle
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Graphical intervals side (4 Columns) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col justify-between gap-4">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2 mb-3">Impacto Neto Gráfico Directo</h4>

            <div className="space-y-3">
              {COEFFICIENTS.filter(c => c.predictor !== 'Intercept').map((coef) => {
                const maxMagnitude = 374.60;
                const barWidth = Math.abs(coef.estimate) / maxMagnitude * 100;

                return (
                  <div key={coef.predictor} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-extrabold text-slate-700 text-[11px] font-sans truncate pr-2" title={coef.label}>{coef.label}</span>
                      <span className="font-mono font-bold text-indigo-600 shrink-0">+${coef.estimate.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden flex">
                        <div
                          className="bg-indigo-600 rounded-full"
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono w-10 text-right">VIF: 1.01</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* business interpretation bullet notes */}
          <div className="bg-slate-50 border border-slate-200/60 rounded p-3 text-xs text-slate-600 leading-relaxed">
            <h5 className="font-extrabold text-slate-800 text-[11px] mb-1.5 flex items-center gap-1 uppercase tracking-wider">
              <Info className="w-3.5 h-3.5 text-indigo-500" /> Interpretación Práctica
            </h5>
            <ul className="list-disc list-inside space-y-1.5 font-medium text-slate-600 text-[11px]">
              <li><strong className="text-slate-900">Programa Fidelidad:</strong> Añade <strong className="text-indigo-600">+$374.60</strong> nulos al cliente.</li>
              <li><strong className="text-slate-900">Omnicanalidad:</strong> Preferir Ambos canales sumará <strong className="text-indigo-600">+$246.00</strong> anuales.</li>
              <li><strong className="text-slate-900">Salario Promedio:</strong> Cada $1,000 extra de saldos incrementan en <strong className="text-emerald-700">+$344.00</strong> el gasto del cliente.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dynamic Coefficient Detailed popup modal */}
      <AnimatePresence>
        {selectedCoef && selectedCoefData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCoef(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-lg w-full max-w-md p-5 shadow-xl border border-slate-205 relative z-10 flex flex-col gap-3 text-left"
            >
              <button
                type="button"
                onClick={() => setSelectedCoef(null)}
                className="absolute right-3.5 top-3.5 p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded transition-colors"
                id="close-coef-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-bold tracking-wider text-indigo-500 font-mono">Estimador Detallado</span>
                <h3 className="text-sm font-black text-slate-900 flex items-baseline gap-1.5">
                  {selectedCoefData.label}
                  <span className="text-[10px] font-mono font-medium text-slate-400">({selectedCoefData.predictor})</span>
                </h3>
              </div>

              <div className="bg-slate-50 rounded p-3 border border-slate-150 grid grid-cols-2 gap-3">
                <div className="space-y-0.5">
                  <span className="text-[8px] text-slate-400 font-bold block uppercase font-sans">Coef. de Impacto (β)</span>
                  <span className="text-xl font-bold text-indigo-700 font-mono">
                    {selectedCoefData.estimate > 0 ? '+' : ''}{selectedCoefData.estimate.toFixed(3)}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[8px] text-slate-400 font-bold block uppercase font-sans">Estadístico t</span>
                  <span className="text-base font-bold text-slate-800 font-mono">
                    {selectedCoefData.tStat.toFixed(2)}
                  </span>
                </div>
                <div className="space-y-0.5 col-span-2 border-t border-slate-200/50 pt-2">
                  <span className="text-[8px] text-slate-400 font-bold block uppercase font-sans">Error Estándar (SE)</span>
                  <span className="text-xs font-bold text-slate-700 font-mono">
                    {selectedCoefData.se.toFixed(5)}
                  </span>
                </div>
                <div className="space-y-0.5 col-span-2">
                  <span className="text-[8px] text-slate-400 font-bold block uppercase font-sans">Significancia estadística (p)</span>
                  <span className="text-xs font-bold text-emerald-600 font-mono">
                    {selectedCoefData.pValue === 0.0001 ? '< .001' : selectedCoefData.pValue} (Extremadamente significativo)
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-[9px] font-extrabold text-slate-800 uppercase tracking-widest font-sans">Interpretación de Negocio:</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed font-sans">{selectedCoefData.description}</p>
              </div>

              <div className="mt-1">
                <button
                  type="button"
                  onClick={() => setSelectedCoef(null)}
                  id="close-coef-modal-ok-btn"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 rounded text-xs transition-colors shadow-xs"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
