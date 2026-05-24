import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PredictionInputs } from './types';

// Importing subcomponents
import Header from './components/Header';
import Footer from './components/Footer';
import NavigationRibbon from './components/NavigationRibbon';
import SimulatorTab from './components/SimulatorTab';
import CoefficientsTab from './components/CoefficientsTab';
import AssumptionsTab from './components/AssumptionsTab';
import DescriptivesTab from './components/DescriptivesTab';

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
        colorClass: 'border-emerald-200 bg-emerald-55 bg-opacity-20 text-emerald-950'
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

  return (
    <div id="app-container" className="w-full min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900 overflow-x-hidden select-none animate-[fadeIn_0.25s_ease-out]">
      <Header />

      <NavigationRibbon activeTab={activeTab} setActiveTab={setActiveTab} />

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
            {activeTab === 'calculator' && (
              <SimulatorTab
                inputs={inputs}
                setInputs={setInputs}
                predictionResult={predictionResult}
                marketingRecommendations={marketingRecommendations}
              />
            )}

            {activeTab === 'coefficients' && <CoefficientsTab />}

            {activeTab === 'assumptions' && <AssumptionsTab />}

            {activeTab === 'descriptives' && <DescriptivesTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
