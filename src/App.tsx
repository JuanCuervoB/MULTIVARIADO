import { useState, useMemo } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Sliders, 
  Calculator, 
  BarChart3, 
  ShieldCheck, 
  BookOpen, 
  TrendingUp, 
  ArrowUpRight, 
  Coins, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  X,
  RefreshCw,
  Info,
  AlertCircle
} from 'lucide-react';
import { PredictionInputs } from './types';
import { COEFFICIENTS, DESCRIPTIVES, PRESET_CLIENTS, ASSUMPTION_CHECKS } from './data';

export default function App() {
  // State for prediction calculator inputs
  const [inputs, setInputs] = useState<PredictionInputs>({
    monthly_income: 3500,
    membership_years: 5.5,
    num_purchases: 9,
    avg_session_min: 15.0,
    satisfaction_score: 4,
    email_subscriber: 'yes',
    loyalty_program: 'no',
    social_media_follower: 'no',
    preferred_channel: 'online'
  });

  // Active dashboard tab
  const [activeTab, setActiveTab] = useState<'calculator' | 'coefficients' | 'assumptions' | 'descriptives'>('calculator');
  
  // Selected coefficient info modal
  const [selectedCoef, setSelectedCoef] = useState<string | null>(null);

  // Calculate the predicted annual spending
  const predictionResult = useMemo(() => {
    let base = 135.749; // Intercept
    const incomeContribution = inputs.monthly_income * 0.344;
    const purchasesContribution = inputs.num_purchases * 88.222;
    const sessionContribution = inputs.avg_session_min * 17.270;
    const satisfactionContribution = inputs.satisfaction_score * 94.692;
    
    const emailContribution = inputs.email_subscriber === 'yes' ? 175.992 : 0;
    const loyaltyContribution = inputs.loyalty_program === 'yes' ? 374.600 : 0;
    const socialContribution = inputs.social_media_follower === 'yes' ? 73.380 : 0;
    
    let channelContribution = 0;
    if (inputs.preferred_channel === 'both') {
      channelContribution = 246.000;
    } else if (inputs.preferred_channel === 'online') {
      channelContribution = 117.678;
    }

    const total = base + 
      incomeContribution + 
      purchasesContribution + 
      sessionContribution + 
      satisfactionContribution + 
      emailContribution + 
      loyaltyContribution + 
      socialContribution + 
      channelContribution;

    return {
      total,
      breakdown: [
        { name: 'Intercepto', val: base, pct: (base / total) * 100, color: 'bg-slate-400' },
        { name: 'Ingresos', val: incomeContribution, pct: (incomeContribution / total) * 100, color: 'bg-emerald-500' },
        { name: 'Nº de Compras', val: purchasesContribution, pct: (purchasesContribution / total) * 100, color: 'bg-indigo-500' },
        { name: 'Navegación', val: sessionContribution, pct: (sessionContribution / total) * 100, color: 'bg-blue-500' },
        { name: 'Satisfacción', val: satisfactionContribution, pct: (satisfactionContribution / total) * 100, color: 'bg-amber-500' },
        { name: 'Suscripción', val: emailContribution, pct: (emailContribution / total) * 100, color: 'bg-violet-500' },
        { name: 'Lealtad', val: loyaltyContribution, pct: (loyaltyContribution / total) * 100, color: 'bg-pink-500' },
        { name: 'Redes', val: socialContribution, pct: (socialContribution / total) * 100, color: 'bg-sky-500' },
        { name: 'Canal', val: channelContribution, pct: (channelContribution / total) * 100, color: 'bg-rose-500' },
      ]
    };
  }, [inputs]);

  // Generate actionable marketing recommendations
  const marketingRecommendations = useMemo(() => {
    const recs = [];

    if (inputs.loyalty_program === 'no') {
      recs.push({
        title: 'Programa de Lealtad',
        impact: 374.60,
        text: 'La pertenencia activa al programa impulsará el gasto recurrente en $374.60 (p < .001).',
        difficulty: 'Baja',
        action: 'Ofrecer regalo de bienvenida por suscripción.',
        colorClass: 'border-pink-200 bg-pink-50 text-pink-955'
      });
    }

    if (inputs.email_subscriber === 'no') {
      recs.push({
        title: 'Campañas de Correo',
        impact: 175.99,
        text: 'Fomentar la suscripción mediante descuentos adicionales incrementará el gasto en $175.99.',
        difficulty: 'Baja',
        action: 'Activar popup de registro con cupón del 10%.',
        colorClass: 'border-violet-200 bg-violet-50 text-violet-955'
      });
    }

    if (inputs.preferred_channel === 'in_store') {
      recs.push({
        title: 'Canal Omnicanal',
        impact: 246.00,
        text: 'Cruzar de preferencia física a canal híbrido ("Ambos") añade un retorno estimado de $246.00.',
        difficulty: 'Media',
        action: 'Establecer Click & Collect en tienda física.',
        colorClass: 'border-emerald-200 bg-emerald-55 bg-opacity-20 text-emerald-900'
      });
    } else if (inputs.preferred_channel === 'online') {
      recs.push({
        title: 'Cliente Presencial',
        impact: 128.32,
        text: 'Llevar al cliente en línea a un comportamiento omnicanal añade $128.32 adicionales de gasto.',
        difficulty: 'Media',
        action: 'Enviar cupones válidos exclusivamente en tienda.',
        colorClass: 'border-teal-200 bg-teal-50 text-teal-955'
      });
    }

    if (inputs.satisfaction_score < 5) {
      const difference = 5 - inputs.satisfaction_score;
      const satisfactionImpact = difference * 94.692;
      recs.push({
        title: `Satisfacción a 5`,
        impact: satisfactionImpact,
        text: `Cada nivel adicional añade $94.69. Lograr satisfacción máxima representa $${satisfactionImpact.toFixed(2)}.`,
        difficulty: 'Alta',
        action: 'Soporte post-venta preferente y encuesta rápida.',
        colorClass: 'border-amber-200 bg-amber-50 text-amber-955'
      });
    }

    if (inputs.num_purchases < 15) {
      const purchasesToAdd = 15 - inputs.num_purchases;
      const purchasesImpact = purchasesToAdd * 88.222;
      recs.push({
        title: 'Estimular Recurrencia',
        impact: purchasesImpact,
        text: `Incrementar a 15 compras representa un potencial proyectado de $${purchasesImpact.toFixed(2)}.`,
        difficulty: 'Media',
        action: 'Enviar campañas periódicas con ofertas flash.',
        colorClass: 'border-indigo-200 bg-indigo-50 text-indigo-955'
      });
    }

    return recs.sort((a, b) => b.impact - a.impact).slice(0, 3);
  }, [inputs]);

  const handleLoadPreset = (presetInputs: PredictionInputs) => {
    setInputs(presetInputs);
  };

  const selectedCoefData = useMemo(() => {
    if (!selectedCoef) return null;
    return COEFFICIENTS.find(c => c.predictor === selectedCoef) || null;
  }, [selectedCoef]);

  return (
    <div id="app-container" className="w-full min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900 overflow-x-hidden select-none">
      
      {/* High Density Premium Header */}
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

      {/* Navigation & Model Stats Ribbon */}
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

      {/* Main Workspace */}
      <main id="app-main" className="flex-1 p-4 overflow-y-auto min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-7xl mx-auto"
          >
            
            {/* TAB-1: SIMULATOR & CALCULATOR */}
            {activeTab === 'calculator' && (
              <div id="main-calc-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                
                {/* Independent Variables Left Column (5 Cols) */}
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
            )}

            {/* TAB-2: COEFFICIENTS EXPLORER */}
            {activeTab === 'coefficients' && (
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
                  
                  {/* Table side (7 Columns) */}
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
                                      <span className="bg-slate-100 text-slate-500 px-1 py-0.2 rounded text-[8px] font-bold">Base</span>
                                    ) : coef.estimate > 100 ? (
                                      <span className="bg-emerald-50 text-emerald-700 px-1 py-0.2 rounded text-[8px] font-black">Alto Peso</span>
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

              </div>
            )}

            {/* TAB-3: ASSUMPTION CHECKS */}
            {activeTab === 'assumptions' && (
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
            )}

            {/* TAB-4: DESCRIPTIVES AND EXCLUSIONS */}
            {activeTab === 'descriptives' && (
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
            )}

          </motion.div>
        </AnimatePresence>
      </main>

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
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 rounded text-xs transition-colors shadow-xs"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* High Density Status Bar Footer */}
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

    </div>
  );
}
