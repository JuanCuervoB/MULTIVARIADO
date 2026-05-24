import { ModelCoefficient, DescriptiveStat, AssumptionCheck, PredictionInputs } from './types';

export const COEFFICIENTS: ModelCoefficient[] = [
  {
    predictor: 'Intercept',
    label: 'Intercepto (Base)',
    description: 'Nivel base de gasto estimado cuando todos los predictores numéricos están en cero y los categóricos están en su nivel de referencia.',
    estimate: 135.749,
    se: 91.1292,
    tStat: 1.49,
    pValue: 0.137,
    pString: '0.137',
    type: 'intercept',
    category: 'system'
  },
  {
    predictor: 'monthly_income',
    label: 'Ingreso Mensual ($)',
    description: 'Aporte por cada dólar de ingreso mensual. Por cada $100 adicionales de ingreso, el gasto anual aumenta en $34.40.',
    estimate: 0.344,
    se: 0.0117,
    tStat: 29.49,
    pValue: 0.0001,
    pString: '< .001',
    type: 'numeric',
    category: 'financial'
  },
  {
    predictor: 'num_purchases',
    label: 'Número de Compras',
    description: 'El estimador más potente por volumen. Cada transacción recurrente suma un promedio de $88.22 al gasto anual.',
    estimate: 88.222,
    se: 5.0820,
    tStat: 17.36,
    pValue: 0.0001,
    pString: '< .001',
    type: 'numeric',
    category: 'engagement'
  },
  {
    predictor: 'avg_session_min',
    label: 'Duración Promedio de Sesión (Min)',
    description: 'Por cada minuto extra que el usuario pasa navegando por sesión, se registra un incremento estimado de $17.27 anuales.',
    estimate: 17.270,
    se: 2.3576,
    tStat: 7.32,
    pValue: 0.0001,
    pString: '< .001',
    type: 'numeric',
    category: 'engagement'
  },
  {
    predictor: 'satisfaction_score',
    label: 'Puntaje de Satisfacción (1-5)',
    description: 'Cada punto de incremento en la escala de satisfacción del cliente se traduce en un incremento de $94.69 en el gasto anual.',
    estimate: 94.692,
    se: 13.2097,
    tStat: 7.17,
    pValue: 0.0001,
    pString: '< .001',
    type: 'numeric',
    category: 'engagement'
  },
  {
    predictor: 'email_subscriber',
    label: 'Suscrito a Email (Sí)',
    description: 'Los clientes suscritos al boletín de noticias por correo gastan en promedio $175.99 más que los que no lo están.',
    estimate: 175.992,
    se: 28.2102,
    tStat: 6.24,
    pValue: 0.0001,
    pString: '< .001',
    type: 'categorical',
    category: 'marketing'
  },
  {
    predictor: 'loyalty_program',
    label: 'Programa de Lealtad (Sí)',
    description: 'El mayor impulsor discreto. La pertenencia activa al programa de lealtad añade un valor de $374.60 al gasto anual del cliente.',
    estimate: 374.600,
    se: 28.4088,
    tStat: 13.19,
    pValue: 0.0001,
    pString: '< .001',
    type: 'categorical',
    category: 'loyalty'
  },
  {
    predictor: 'social_media_follower',
    label: 'Seguidor en Redes Sociales (Sí)',
    description: 'Los clientes que siguen las redes sociales corporativas de la marca gastan unos $73.38 adicionales al año.',
    estimate: 73.380,
    se: 27.3445,
    tStat: 2.68,
    pValue: 0.008,
    pString: '.008',
    type: 'categorical',
    category: 'marketing'
  },
  {
    predictor: 'preferred_channel_both',
    label: 'Canal Preferido: Ambos (vs In-Store)',
    description: 'La omnicanalidad absoluta (tanto en tienda como en línea) estimula el gasto en $246.00 extra frente a preferir solo tienda física.',
    estimate: 246.000,
    se: 34.8471,
    tStat: 7.06,
    pValue: 0.0001,
    pString: '< .001',
    type: 'categorical',
    category: 'marketing'
  },
  {
    predictor: 'preferred_channel_online',
    label: 'Canal Preferido: Online (vs In-Store)',
    description: 'La preferencia exclusiva de compras en línea añade $117.68 de gasto anual sobre la base de tienda física.',
    estimate: 117.678,
    se: 33.1923,
    tStat: 3.55,
    pValue: 0.001,
    pString: '.001',
    type: 'categorical',
    category: 'marketing'
  }
];

export const DESCRIPTIVES: DescriptiveStat[] = [
  {
    variable: 'annual_spending',
    label: 'Gasto Anual ($) [Variable Dependiente]',
    n: 550,
    mean: 3337.62,
    median: 3336.00,
    sd: 653.334,
    min: 1000.44,
    max: 5351.20,
    includedInModel: true
  },
  {
    variable: 'monthly_income',
    label: 'Ingreso Mensual ($)',
    n: 550,
    mean: 3503.05,
    median: 3477.50,
    sd: 1171.087,
    min: 800.00,
    max: 7195.00,
    includedInModel: true
  },
  {
    variable: 'membership_years',
    label: 'Años de Membresía (Antigüedad)',
    n: 550,
    mean: 5.59,
    median: 6.00,
    sd: 3.557,
    min: 0.00,
    max: 11.00,
    includedInModel: false,
    exclusionReason: 'Excluido del modelo final tras un refinamiento debido a falta de significancia estadística en la optimización del modelo.'
  },
  {
    variable: 'num_purchases',
    label: 'Número de Compras',
    n: 550,
    mean: 8.87,
    median: 9.00,
    sd: 2.691,
    min: 2.00,
    max: 17.00,
    includedInModel: true
  },
  {
    variable: 'avg_session_min',
    label: 'Duración de Sesión (Min)',
    n: 550,
    mean: 14.89,
    median: 14.85,
    sd: 5.786,
    min: 1.50,
    max: 32.60,
    includedInModel: true
  },
  {
    variable: 'satisfaction_score',
    label: 'Puntaje de Satisfacción (1-5)',
    n: 550,
    mean: 3.63,
    median: 4.00,
    sd: 1.028,
    min: 1.00,
    max: 5.00,
    includedInModel: true
  },
  {
    variable: 'age',
    label: 'Edad (Años)',
    n: 550,
    mean: 41.39,
    median: 42.00,
    sd: 13.345,
    min: 18.00,
    max: 64.00,
    includedInModel: false,
    exclusionReason: 'Excluido del modelo final debido a bajísima correlación lineal con el gasto anual (r = -0.056, sin significancia estadística) y para mantener la parsimonia del modelo.'
  },
  {
    variable: 'num_complaints',
    label: 'Número de Quejas',
    n: 550,
    mean: 1.11,
    median: 1.00,
    sd: 0.984,
    min: 0.00,
    max: 5.00,
    includedInModel: false,
    exclusionReason: 'Excluido debido a que la correlación con la variable dependiente fue prácticamente insignificante (r = -0.068) y no aportaba capacidad de predicción incremental en presencia de la satisfacción.'
  }
];

export const PRESET_CLIENTS: { name: string; description: string; inputs: PredictionInputs }[] = [
  {
    name: 'Cliente Promedio',
    description: 'Representa los valores promedio (media estadística) del conjunto de 550 observaciones.',
    inputs: {
      monthly_income: 3503,
      membership_years: 5.6,
      num_purchases: 9,
      avg_session_min: 14.9,
      satisfaction_score: 4,
      email_subscriber: 'yes',
      loyalty_program: 'no',
      social_media_follower: 'no',
      preferred_channel: 'online'
    }
  },
  {
    name: 'Promotor Omnicanal VIP',
    description: 'Cliente de altos ingresos, alta satisfacción, miembro del programa de lealtad y omnicanal.',
    inputs: {
      monthly_income: 5800,
      membership_years: 9,
      num_purchases: 14,
      avg_session_min: 24.5,
      satisfaction_score: 5,
      email_subscriber: 'yes',
      loyalty_program: 'yes',
      social_media_follower: 'yes',
      preferred_channel: 'both'
    }
  },
  {
    name: 'Usuario Nuevo en Tienda',
    description: 'Cliente de ingresos estándar que prefiere comprar presencialmente y lleva pocos meses.',
    inputs: {
      monthly_income: 2900,
      membership_years: 1,
      num_purchases: 5,
      avg_session_min: 8.5,
      satisfaction_score: 3,
      email_subscriber: 'no',
      loyalty_program: 'no',
      social_media_follower: 'no',
      preferred_channel: 'in_store'
    }
  },
  {
    name: 'Cliente Online Leal',
    description: 'Cliente altamente aficionado a la plataforma online, muy satisfecho, con gran antigüedad pero sin programa de lealtad.',
    inputs: {
      monthly_income: 4200,
      membership_years: 8,
      num_purchases: 11,
      avg_session_min: 19.0,
      satisfaction_score: 5,
      email_subscriber: 'yes',
      loyalty_program: 'no',
      social_media_follower: 'yes',
      preferred_channel: 'online'
    }
  }
];

export const ASSUMPTION_CHECKS: AssumptionCheck[] = [
  {
    category: 'Normalidad',
    title: 'Pruebas de Normalidad de Residuos',
    status: 'passed',
    description: 'Se valida que los residuos del modelo se distribuyen de forma normal. Las tres pruebas de bondad de ajuste de hipótesis nula (los datos son normales) arrojan valores p > 0.05, por tanto, NO se rechaza la hipótesis de normalidad.',
    tests: [
      { name: 'Shapiro-Wilk', statistic: 0.998, pValue: 0.589, pString: '.589', decision: 'No rechazar H0', meaning: 'Distribución Normal confirmada' },
      { name: 'Kolmogorov-Smirnov', statistic: 0.0222, pValue: 0.950, pString: '.950', decision: 'No rechazar H0', meaning: 'Ajuste perfecto a la teórica' },
      { name: 'Anderson-Darling', statistic: 0.213, pValue: 0.853, pString: '.853', decision: 'No rechazar H0', meaning: 'Colas de distribución normales' }
    ]
  },
  {
    category: 'Homocedasticidad',
    title: 'Pruebas de Varianza Constante',
    status: 'passed',
    description: 'Se verifica que los errores mantienen una varianza constante a lo largo de las observaciones (sin patrones de embudo). Al tener valores p > 0.05 en todas las pruebas, se descarta la presencia de heterocedasticidad.',
    tests: [
      { name: 'Breusch-Pagan', statistic: 6.19, pValue: 0.799, pString: '.799', decision: 'No rechazar H0', meaning: 'Homocedasticidad confirmada' },
      { name: 'Goldfeld-Quandt', statistic: 0.931, pValue: 0.720, pString: '.720', decision: 'No rechazar H0', meaning: 'Varianza simétrica en cortes' },
      { name: 'Harrison-McCabe', statistic: 0.518, pValue: 0.723, pString: '.723', decision: 'No rechazar H0', meaning: 'Ausencia de quiebres de varianza' }
    ]
  },
  {
    category: 'Independencia',
    title: 'Prueba de Autocorrelación',
    status: 'passed',
    description: 'Se evalúa la correlación entre términos de error consecutivos. El estadístico DW se ubica sumamente cerca del valor ideal de 2.0 (1.94) y el p-value de 0.498 indica que no hay autocorrelación residual.',
    tests: [
      { name: 'Durbin–Watson', statistic: 1.94, pValue: 0.498, pString: '.498', decision: 'No rechazar H0 (Autocorrelación = 0.0255)', meaning: 'Residuos independientes (sin correlación temporal/secuencial)' }
    ]
  },
  {
    category: 'Multicolinealidad',
    title: 'Diagnósticos de Colinealidad (VIF)',
    status: 'passed',
    description: 'Un Factor de Inflación de la Varianza (VIF) cercano a 1 indica que los predictores no están correlacionados entre sí. Idealmente deben ser menores a 5. En este modelo todos los VIFs son iguales a 1.00 o 1.01, garantizando que los coeficientes estimados son estables y limpios.',
    tests: [
      { name: 'Ingreso Mensual (VIF)', statistic: 1.01, pValue: 1.0, pString: '-', decision: 'Bajo (Ideal)', meaning: 'Sin correlación cruzada' },
      { name: 'Número de Compras (VIF)', statistic: 1.01, pValue: 1.0, pString: '-', decision: 'Bajo (Ideal)', meaning: 'Sin correlación cruzada' },
      { name: 'Duración de Sesión (VIF)', statistic: 1.01, pValue: 1.0, pString: '-', decision: 'Bajo (Ideal)', meaning: 'Sin correlación cruzada' },
      { name: 'Puntaje de Satisfacción (VIF)', statistic: 1.00, pValue: 1.0, pString: '-', decision: 'Excelente', meaning: 'Independiente' }
    ]
  }
];
