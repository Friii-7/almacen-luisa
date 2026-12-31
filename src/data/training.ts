export interface TrainingService {
  id: string;
  title: string;
  description: string;
  icon: 'training' | 'nutrition';
}

export const trainingServices: TrainingService[] = [
  {
    id: 'entrenamiento',
    title: 'Entrenamiento',
    description:
      'Protocolos de hipertrofia y fuerza, presencial u online, adaptados a tu nivel, con progresión controlada por RPE/RIR.',
    icon: 'training',
  },
  {
    id: 'alimentacion',
    title: 'Alimentación',
    description:
      'Orientación de alimentación para acompañar tu entrenamiento, tus hábitos y el objetivo que quieres lograr.',
    icon: 'nutrition',
  },
];
