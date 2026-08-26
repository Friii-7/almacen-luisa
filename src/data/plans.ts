export interface TrainingPlan {
  id: string;
  name: string;
  tagline: string;
  features: string[];
  /** null = precio pendiente de configurar */
  price: number | null;
  highlighted?: boolean;
}

export const trainingPlans: TrainingPlan[] = [
  {
    id: 'start',
    name: 'START',
    tagline: 'Para comenzar a entrenar.',
    features: [
      'Plan de entrenamiento inicial',
      'Orientación por objetivo',
      'Acceso a recursos básicos',
    ],
    price: null,
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Entrenamiento personalizado + seguimiento.',
    features: [
      'Plan 100% personalizado',
      'Seguimiento semanal',
      'Ajustes según progreso',
      'Canal directo con Luisa',
    ],
    price: null,
    highlighted: true,
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    tagline: 'Acompañamiento integral.',
    features: [
      'Todo lo incluido en PRO',
      'Seguimiento diario',
      'Videollamadas periódicas',
      'Prioridad en consultas',
      'Recomendación de suplementos',
    ],
    price: null,
  },
];
