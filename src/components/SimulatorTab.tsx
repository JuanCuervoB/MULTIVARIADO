import React from 'react';
import { RefreshCw, Coins, ArrowUpRight, Sparkles } from 'lucide-react';
import { PredictionInputs, MarketingRecommendation } from '../types';
import { PRESET_CLIENTS } from '../data';

interface SimulatorTabProps {
  inputs: PredictionInputs;
  setInputs: React.Dispatch<React.SetStateAction<PredictionInputs>>;
  predictionResult: {
    total: number;
    breakdown: Array<{
      name: string;
      val: number;
      pct: number;
      color: string;
    }>;
  };
  marketingRecommendations: MarketingRecommendation[];
}

export default function SimulatorTab({
  inputs,
  setInputs,
  predictionResult,
  marketingRecommendations
}: SimulatorTabProps) {

  const handleLoadPreset = (presetInputs: PredictionInputs) => {
    setInputs(presetInputs);
  };

  return (
    <div id="main-calc-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      
      {/* Independent Variables Left Column (4 Cols) */}
      <section className="lg:col-span-4 flex flex-col gap-4">
        
        {/* Preset Quick Profile Selection */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4">
          <h2 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2 flex items-center justify-between">
            <span>Perfiles de Cliente (x_p)</span>
            <span className="text-[9px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">Preajustes</span>
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_CLIENTS.map((profile) => (
              <button
                key={profile.name}
                type="button"
                onClick={() => handleLoadPreset(profile.inputs)}
                className="p-2 border border-slate-200 rounded bg-slate-50 hover:bg-slate-100 hover:border-slate-300 text-left transition-all active:scale-95"
              >
                <div className="font-bold text-[11px] text-slate-800 truncate">{profile.name}</div>
                <div className="text-[9px] text-slate-400 line-clamp-1 mt-0.5">{profile.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Range Sliders Setup */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex-1 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2 flex justify-between items-center">
              <span>Variables de Entrada</span>
              <button
                onClick={() => handleLoadPreset(PRESET_CLIENTS[0].inputs)}
                className="text-[9px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 active:scale-95"
              >
                <RefreshCw className="w-2.5 h-2.5" />
                Restablecer
              </button>
            </h2>

            {/* Numeric values */}
            <div className="space-y-4">
              {/* Income */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="font-bold text-slate-700">Ingreso Mensual (x₁) <span className="font-mono text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded ml-1">β₁=+0.344</span></span>
                  <span className="font-mono font-bold text-slate-900">${inputs.monthly_income} USD</span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="7195"
                  step="25"
                  value={inputs.monthly_income}
                  onChange={(e) => setInputs({ ...inputs, monthly_income: Number(e.target.value) })}
                  className="w-full accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                  <span>Mín Descriptivo: <strong>$800.00</strong></span>
                  <span className="text-indigo-600">Media: $3,503.05</span>
                  <span>Máx Descriptivo: <strong className="text-slate-950 font-bold">$7,195.00</strong></span>
                </div>
              </div>

              {/* Purchases */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="font-bold text-slate-700">Número de Compras (x₂) <span className="font-mono text-[9px] text-indigo-600 bg-indigo-50 px-1 rounded ml-1">β₂=+88.22</span></span>
                  <span className="font-mono font-bold text-slate-900">{inputs.num_purchases} transacciones</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="17"
                  step="1"
                  value={inputs.num_purchases}
                  onChange={(e) => setInputs({ ...inputs, num_purchases: Number(e.target.value) })}
                  className="w-full accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                  <span>Mín Descriptivo: <strong>2.00</strong></span>
                  <span className="text-indigo-600">Media: 8.87</span>
                  <span>Máx Descriptivo: <strong className="text-slate-950 font-bold">17.00</strong></span>
                </div>
              </div>

              {/* Session Minutes */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="font-bold text-slate-700">Minutos por Sesión (x₃) <span className="font-mono text-[9px] text-indigo-600 bg-indigo-50 px-1 rounded ml-1">β₃=+17.27</span></span>
                  <span className="font-mono font-bold text-slate-900">{inputs.avg_session_min}m</span>
                </div>
                <input
                  type="range"
                  min="1.5"
                  max="32.6"
                  step="0.5"
                  value={inputs.avg_session_min}
                  onChange={(e) => setInputs({ ...inputs, avg_session_min: Number(e.target.value) })}
                  className="w-full accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                  <span>Mín Descriptivo: <strong>1.50 min</strong></span>
                  <span className="text-indigo-600">Media: 14.89m</span>
                  <span>Máx Descriptivo: <strong className="text-slate-950 font-bold">32.60 min</strong></span>
                </div>
              </div>

              {/* Customer Satisfaction Score */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-slate-700">Satisfacción (1-5) (x₄) <span className="font-mono text-[9px] text-amber-600 bg-amber-50 px-1 rounded ml-1">β₄=+94.69</span></span>
                  <span className="font-mono font-bold text-slate-900">{inputs.satisfaction_score} ★</span>
                </div>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      key={stars}
                      type="button"
                      onClick={() => setInputs({ ...inputs, satisfaction_score: stars })}
                      className={`flex-1 py-1 rounded text-[11px] font-bold border transition-all ${
                        inputs.satisfaction_score === stars
                          ? 'bg-amber-500 border-amber-500 text-white shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {stars}★
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                  <span>Mín Descriptivo: <strong>1.00</strong></span>
                  <span className="text-indigo-600">Media: 3.63</span>
                  <span>Máx Descriptivo: <strong className="text-slate-950 font-bold">5.00</strong></span>
                </div>
              </div>
            </div>

            {/* Categorical Toggles Container */}
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Atributos Categóricos</span>
              
              {/* Email Sub */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-700">Suscrito Boletín <span className="font-mono text-[9px] text-indigo-600 bg-indigo-50 px-1 rounded">+175.99</span></span>
                  <span className="text-[9px] text-slate-400 leading-none">Email marketing activo</span>
                </div>
                <div className="inline-flex rounded border border-slate-200 p-0.5 bg-slate-150 text-[11px] shrink-0">
                  <button
                    onClick={() => setInputs({ ...inputs, email_subscriber: 'yes' })}
                    className={`px-2 py-0.5 rounded font-bold ${inputs.email_subscriber === 'yes' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
                  >
                    Sí
                  </button>
                  <button
                    onClick={() => setInputs({ ...inputs, email_subscriber: 'no' })}
                    className={`px-2 py-0.5 rounded font-bold ${inputs.email_subscriber === 'no' ? 'bg-white shadow text-slate-500' : 'text-slate-500'}`}
                  >
                    No
                  </button>
                </div>
              </div>

              {/* Loyalty Program */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-700">Prog. de Lealtad <span className="font-mono text-[9px] text-pink-600 bg-pink-50 px-1 rounded">+374.60</span></span>
                  <span className="text-[9px] text-slate-400 leading-none">Miembro VIP regular</span>
                </div>
                <div className="inline-flex rounded border border-slate-200 p-0.5 bg-slate-150 text-[11px] shrink-0">
                  <button
                    onClick={() => setInputs({ ...inputs, loyalty_program: 'yes' })}
                    className={`px-2 py-0.5 rounded font-bold ${inputs.loyalty_program === 'yes' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
                  >
                    Sí
                  </button>
                  <button
                    onClick={() => setInputs({ ...inputs, loyalty_program: 'no' })}
                    className={`px-2 py-0.5 rounded font-bold ${inputs.loyalty_program === 'no' ? 'bg-white shadow text-slate-500' : 'text-slate-500'}`}
                  >
                    No
                  </button>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-700">Seguidor de Redes <span className="font-mono text-[9px] text-sky-600 bg-sky-50 px-1 rounded">+73.38</span></span>
                  <span className="text-[9px] text-slate-400 leading-none">Canales de difusión</span>
                </div>
                <div className="inline-flex rounded border border-slate-200 p-0.5 bg-slate-150 text-[11px] shrink-0">
                  <button
                    onClick={() => setInputs({ ...inputs, social_media_follower: 'yes' })}
                    className={`px-2 py-0.5 rounded font-bold ${inputs.social_media_follower === 'yes' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
                  >
                    Sí
                  </button>
                  <button
                    onClick={() => setInputs({ ...inputs, social_media_follower: 'no' })}
                    className={`px-2 py-0.5 rounded font-bold ${inputs.social_media_follower === 'no' ? 'bg-white shadow text-slate-500' : 'text-slate-500'}`}
                  >
                    No
                  </button>
                </div>
              </div>

              {/* Preferred Channel */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[11px]">
                  <span className="font-bold text-slate-700 font-sans">Canal Preferido</span>
                  <span className="text-[9px] text-slate-400">Control: Físico (+$0)</span>
                </div>
                <div className="grid grid-cols-3 gap-1 bg-slate-150 p-0.5 rounded border border-slate-200 text-[10px]">
                  <button
                    onClick={() => setInputs({ ...inputs, preferred_channel: 'in_store' })}
                    className={`py-1 rounded font-bold text-center ${inputs.preferred_channel === 'in_store' ? 'bg-white shadow text-indigo-600' : 'text-slate-600'}`}
                  >
                    Físico
                  </button>
                  <button
                    onClick={() => setInputs({ ...inputs, preferred_channel: 'online' })}
                    className={`py-1 rounded font-bold text-center ${inputs.preferred_channel === 'online' ? 'bg-white shadow text-indigo-600' : 'text-slate-600'}`}
                  >
                    Online
                  </button>
                  <button
                    onClick={() => setInputs({ ...inputs, preferred_channel: 'both' })}
                    className={`py-1 rounded font-bold text-center ${inputs.preferred_channel === 'both' ? 'bg-white shadow text-indigo-600' : 'text-slate-600'}`}
                  >
                    Ambos
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 text-slate-600">
            <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
              <code className="text-[10px] text-indigo-800 font-mono block break-words">
                ŷ = 135.75 + 0.344x₁ + 88.22x₂ + 17.27x₃ + 94.69x₄ + ε
              </code>
            </div>
          </div>
        </div>

        {/* High Density Confidence Level Block */}
        <div className="bg-indigo-600 text-white rounded-lg p-4 shadow-md">
          <span className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Nivel de Confianza (Confidence)</span>
          <div className="text-2xl font-mono font-bold">95.0%</div>
          <p className="text-[10px] mt-2 opacity-75 italic leading-snug">α = 0.05 | DOF = 540 | Grados de Libertad Corregidos</p>
        </div>
      </section>

      {/* Dashboard Center & Outputs (8 Cols) */}
      <section className="lg:col-span-8 flex flex-col gap-4">
        
        {/* Central Prediction Hero Box */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col justify-between flex-1 min-h-[16rem]">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-3">
            <h2 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Predicción de Variable de Interés (ŷ)</h2>
            <span className="text-[9px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-mono font-bold">ESTIMADOR FIABLE</span>
          </div>

          <div className="relative w-full h-full min-h-[11rem] border border-slate-150 rounded bg-slate-50 overflow-hidden flex items-center justify-center">
            
            {/* Subdued CSS Graph Background lines */}
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 opacity-40 pointer-events-none">
              {Array.from({ length: 72 }).map((_, i) => (
                <div key={i} className="border-r border-b border-slate-200/50" />
              ))}
            </div>

            <div className="z-10 text-center select-all p-4 w-full">
              <div className="text-[10px] font-extrabold text-indigo-600 uppercase mb-1 tracking-[0.2em]">Rendimiento Final de Gasto Anual Predictor (annual_spending)</div>
              <div className="text-5xl sm:text-6xl md:text-7xl font-mono font-black text-slate-800 tracking-tighter italic">
                ${Math.floor(predictionResult.total).toLocaleString()}
                <span className="text-2xl sm:text-3xl opacity-50">.{(predictionResult.total % 1).toFixed(2).slice(2)}</span>
              </div>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="h-0.5 w-12 bg-emerald-400 rounded-full" />
                <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/50">PREDICCIÓN CON BAJO SESGO (MCO)</span>
                <span className="h-0.5 w-12 bg-emerald-400 rounded-full" />
              </div>
              <div className="flex flex-wrap justify-between items-center text-[10px] text-slate-500 font-mono mt-4 max-w-lg mx-auto pt-3 border-t border-slate-200/50 gap-2">
                <span>Mín Real Observado: <strong>$1,000.44 USD</strong></span>
                <span className="text-indigo-600">Media Poblacional: $3,337.62 USD</span>
                <span>Máx Real Observado: <strong className="text-slate-950 font-bold">$5,351.20 USD</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Triple Statistics Matrix directly copied from theme parameters */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between shadow-sm">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">R-CUADRADO (AJUSTADO)</span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-slate-700">0.7691</span>
            <div className="w-full h-1 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
              <div className="w-[76.9%] h-full bg-indigo-500 rounded-full" />
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between shadow-sm">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">ERR DE ESTIMACIÓN (RSE)</span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-slate-700">$232.40</span>
            <div className="w-full h-1 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
              <div className="w-[12%] h-full bg-emerald-400 rounded-full" />
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between shadow-sm">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">VALOR p (MODELO)</span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-emerald-600">&lt; 0.001</span>
            <span className="text-[9px] text-emerald-500 font-extrabold uppercase mt-1">Altamente Significativo</span>
          </div>
        </div>

        {/* Proportion waterfall block */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-2.5">
            <h3 className="text-[11px] font-extrabold uppercase text-slate-700 flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 text-indigo-500" />
              Aporte Proporcional de los Predictores en esta Simulación
            </h3>
            <span className="text-[9px] font-mono text-slate-400">Contribución (%)</span>
          </div>

          <div className="w-full h-3 rounded bg-slate-100 flex overflow-hidden shadow-inner mb-3">
            {predictionResult.breakdown.map((item) => (
              item.val > 0 && (
                <div
                  key={item.name}
                  style={{ width: `${item.pct}%` }}
                  className={`${item.color} h-full transition-all duration-300 relative cursor-pointer`}
                  title={`${item.name}: $${item.val.toFixed(2)} (${item.pct.toFixed(1)}%)`}
                />
              )
            ))}
          </div>

          {/* Inline small legends grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
            {predictionResult.breakdown.map((item) => {
              if (item.val <= 0) return null;
              return (
                <div key={item.name} className="flex flex-col border border-slate-100 p-1.5 rounded bg-slate-50 text-[10px]">
                  <div className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                    <span className="font-bold text-slate-600 truncate" title={item.name}>{item.name}</span>
                  </div>
                  <span className="font-bold font-mono text-slate-800 mt-0.5">
                    +${item.val.toFixed(1)}
                  </span>
                  <span className="text-[8px] text-slate-400 font-semibold leading-none">{item.pct.toFixed(1)}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommendations layout (Three Cards Row) */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <h3 className="text-[11px] font-extrabold uppercase text-slate-700">Estrategias de Optimización Comercial</h3>
            </div>
            <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black uppercase">Prescriptivo</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {marketingRecommendations.map((rec) => (
              <div 
                key={rec.title} 
                className={`border rounded-lg p-3 flex flex-col justify-between gap-2.5 shadow-sm hover:shadow-md transition-shadow ${rec.colorClass}`}
              >
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-[11px] font-black text-slate-800 tracking-tight leading-normal uppercase">{rec.title}</h4>
                    <span className="text-[8px] bg-slate-200/60 font-bold px-1.5 rounded text-slate-700 uppercase">{rec.difficulty}</span>
                  </div>
                  <p className="text-[10px] text-slate-600 font-medium leading-relaxed">{rec.text}</p>
                </div>
                
                <div className="border-t border-slate-200/50 pt-2 shrink-0">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-[8px] uppercase tracking-wider text-slate-400">Impacto Neto:</span>
                    <span className="font-bold font-mono text-emerald-600">+${rec.impact.toFixed(2)}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-[9px] bg-white text-slate-700 border border-slate-200/60 rounded px-1.5 py-0.5">
                    <ArrowUpRight className="w-2.5 h-2.5 text-indigo-500 shrink-0" />
                    <span className="truncate text-slate-600 font-semibold" title={rec.action}>Mejora: {rec.action}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
}
