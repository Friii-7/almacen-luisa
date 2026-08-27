export interface TrainingService {
  id: string;
  title: string;
  description: string;
  icon: 'personal' | 'online' | 'plans' | 'tracking';
}

export const trainingServices: TrainingService[] = [
  {
    id: 'personalizado',
    title: 'Entrenamiento personalizado',
    description:
      'Protocolos adaptados a tu nivel: hipertrofia, fuerza, densidad y volumen con foco en tren inferior y espalda alta.',
    icon: 'personal',
  },
  {
    id: 'online',
    title: 'Entrenamiento online',
    description:
      'Acompañamiento remoto con progresión por RPE/RIR para entrenar desde casa o gimnasio.',
    icon: 'online',
  },
  {
    id: 'planes',
    title: 'Planes de entrenamiento',
    description:
      'Bloques periodizados (adaptación → pico → deload) orientados a glúteo, isquiotibiales, espalda alta y hombro.',
    icon: 'plans',
  },
  {
    id: 'seguimiento',
    title: 'Seguimiento personalizado',
    description:
      'Control de volumen, intensidad y recuperación con ajustes periódicos según tu progreso.',
    icon: 'tracking',
  },
];

export const homePillars = [
  {
    id: 'entrenamiento',
    title: 'ENTRENAMIENTO',
    description: 'Protocolos de fuerza e hipertrofia con Luisa.',
    href: '/#entrenamiento',
    accent: 'train',
  },
  {
    id: 'tienda',
    title: 'TRAINING STORE',
    description: 'Suplementos y productos para potenciar tus resultados.',
    href: '/productos',
    accent: 'shop',
  },
  {
    id: 'luisa',
    title: 'CONOCE A LUISA',
    description: 'Conoce la entrenadora detrás de TRAINING.',
    href: '/#luisa',
    accent: 'coach',
  },
] as const;
