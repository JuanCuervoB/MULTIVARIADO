import { AlertCircle, HelpCircle } from 'lucide-react';
import { DESCRIPTIVES } from '../data';

export default function DescriptivesTab() {
  return (
    <div className="space-y-4">
      {/* Omissions & correlations overview */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4.5 h-4.5 text-indigo-500" />
          <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Estadísticas Descriptivas y Justificación de Exclusiones</h3>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed max-w-4xl">
          La muestra limpia consta de un tamaño total consolidado de <strong>N=550</strong> observaciones. Durante el ajuste metodológico, las variables redundantes o de bajísima correlación lineal con el gasto observado fueron omitidas para resguardar la parsimonia de los estimadores de negocio.
        </p>

        <div className="bg-amber-50 border border-amber-200/80 rounded p-3 text-xs text-amber-900">
          <div className="flex gap-2 items-start">
            <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold uppercase text-[10px] tracking-wider text-amber-950 block">¿Por qué excluimos las variables "Edad", "Quejas" y "Antigüedad"?</strong>
              <p className="mt-1 font-medium text-amber-850">
                La matriz de correlación preliminar arrojó un r nulo para la edad (<strong className="text-rose-700 font-mono">r = -0.056</strong>) y el número de quejas del usuario con el gasto final (<strong className="text-rose-700 font-mono">r = -0.068</strong>). Asimismo, removimos la antigüedad del cliente por falta de significancia estadística incremental. Incluirlas incrementaba artificialmente la complejidad lineal del modelo, inflando el inflador de varianza (VIF). Su eliminación garantiza un modelo predictivo robusto, parsimonioso y estadísticamente limpio.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed descriptives stats table */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estadísticos Descriptivos Generales de la Muestra (N=550)</span>
          <span className="text-[9px] font-mono text-slate-400">Parámetros Centrales</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-3">Variable</th>
                <th className="p-3 text-right">Media (μ)</th>
                <th className="p-3 text-right">Mediana</th>
                <th className="p-3 text-right">Desviación (SD)</th>
                <th className="p-3 text-right">Valor Mínimo</th>
                <th className="p-3 text-right">Valor Máximo</th>
                <th className="p-3 text-center">Estado en Modelo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DESCRIPTIVES.map((desc) => (
                <tr key={desc.variable} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-3">
                    <span className="font-sans font-bold text-slate-800 text-xs block leading-tight">{desc.label}</span>
                    <span className="text-[9px] text-slate-400 font-mono mt-0.5">{desc.variable}</span>
                  </td>
                  <td className="p-3 text-right font-bold text-slate-900">{desc.mean.toFixed(2)}</td>
                  <td className="p-3 text-right text-slate-600">{desc.median.toFixed(2)}</td>
                  <td className="p-3 text-right text-slate-500">{desc.sd.toFixed(3)}</td>
                  <td className="p-3 text-right text-slate-500">{desc.min.toFixed(2)}</td>
                  <td className="p-3 text-right text-slate-500">{desc.max.toFixed(2)}</td>
                  <td className="p-3 text-center">
                    {desc.includedInModel ? (
                      <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-100 uppercase">
                        Incluido
                      </span>
                    ) : (
                      <span className="bg-rose-50 text-rose-700 text-[9px] font-bold px-2 py-0.5 rounded border border-rose-100 uppercase">
                        Excluido
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
