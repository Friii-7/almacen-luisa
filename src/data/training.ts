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
      'Planes adaptados al nivel, objetivos y condición física de cada persona.',
    icon: 'personal',
  },
  {
    id: 'online',
    title: 'Entrenamiento online',
    description:
      'Acompañamiento remoto para entrenar desde casa o gimnasio.',
    icon: 'online',
  },
  {
    id: 'planes',
    title: 'Planes de entrenamiento',
    description:
      'Rutinas estructuradas según objetivos: pérdida de grasa, aumento de masa muscular, tonificación, fuerza y acondicionamiento físico.',
    icon: 'plans',
  },
  {
    id: 'seguimiento',
    title: 'Seguimiento personalizado',
    description:
      'Control del progreso y ajustes periódicos del entrenamiento.',
    icon: 'tracking',
  },
];

export const homePillars = [
  {
    id: 'entrenamiento',
    title: 'ENTRENAMIENTO',
    description: 'Entrena con Luisa y alcanza tus objetivos.',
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
