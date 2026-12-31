/**
 * Identidad visual y keywords del protocolo TRAINING / Bloque V3
 * Prioridad visual alineada a la nube de palabras del PDF.
 */

export const brandPalette = {
  accent: '#FF3E8E',
  accentSoft: '#FF6FAE',
  black: '#0A090C',
  white: '#F6F1F4',
  muted: '#B3A9B1',
  dim: '#8A8089',
  meta: '#E67E22',
  shared: '#9B59B6',
  warn: '#F1C40F',
  danger: '#E74C3C',
  deload: '#3498DB',
} as const;

export const programMeta = {
  name: 'Protocolo de entrenamiento',
  coach: 'Luisa Gonzales',
  block: 'Bloque V3',
  duration: '6 semanas',
  sessions: '36 sesiones',
  level: 'Nivel avanzado',
  foci: ['Tren inferior pesado', 'Espalda alta + hombro'] as const,
} as const;

export interface KeywordItem {
  label: string;
  /** 1–10: peso visual en la nube */
  weight: number;
}

/** Nube de palabras priorizada (mayor → menor relevancia) */
export const keywordCloud: KeywordItem[] = [
  { label: 'GLÚTEO', weight: 10 },
  { label: 'ESPALDA ALTA', weight: 10 },
  { label: 'HOMBRO', weight: 9 },
  { label: 'ISQUIOTIBIALES', weight: 9 },
  { label: 'HIP THRUST', weight: 9 },
  { label: 'ENTRENAMIENTO', weight: 8 },
  { label: 'FUERZA', weight: 8 },
  { label: 'HIPERTROFIA', weight: 8 },
  { label: 'RDL', weight: 8 },
  { label: 'SENTADILLA', weight: 7 },
  { label: 'METABÓLICO', weight: 7 },
  { label: 'DENSIDAD', weight: 7 },
  { label: 'VOLUMEN', weight: 7 },
  { label: 'RACK PULL', weight: 6 },
  { label: 'PERIODIZACIÓN', weight: 6 },
  { label: 'RPE', weight: 6 },
  { label: 'RIR', weight: 6 },
  { label: 'CORE', weight: 5 },
  { label: 'TRAPECIO', weight: 5 },
  { label: 'CUÁDRICEPS', weight: 5 },
  { label: 'DELOAD', weight: 5 },
  { label: 'MOVILIDAD', weight: 4 },
  { label: 'ACTIVACIÓN', weight: 4 },
  { label: 'FST-7', weight: 4 },
  { label: 'CLUSTER', weight: 4 },
  { label: 'DROP SET', weight: 3 },
  { label: 'MYO-REPS', weight: 3 },
  { label: 'WIDOWMAKER', weight: 3 },
  { label: 'EVOLVEFITPRO', weight: 3 },
];

export const protocolHighlights = [
  { label: '6 semanas', detail: 'Periodización completa' },
  { label: '36 sesiones', detail: 'Progresión estructurada' },
  { label: 'Nivel avanzado', detail: 'Volumen e intensidad' },
  { label: 'MRV → Deload', detail: 'Adaptación hasta pico' },
] as const;

export const focusAreas = [
  {
    id: 'lower',
    title: 'Tren inferior',
    description: 'Glúteo, isquiotibiales y cuádriceps con énfasis en Hip Thrust, RDL y sentadilla profunda.',
    tags: ['Hip Thrust', 'RDL', 'Sentadilla', 'Bulgarian Split Squat'],
  },
  {
    id: 'upper',
    title: 'Espalda alta + hombro',
    description: 'Densidad y volumen en remo, rack pull, face pull y trabajo de hombro en máquina.',
    tags: ['Rack Pull', 'Remo', 'Face Pull', 'Elevaciones laterales'],
  },
  {
    id: 'methods',
    title: 'Métodos avanzados',
    description: 'Clusters, drop sets, Myo-Reps, FST-7 y bloques metabólicos controlados por RPE/RIR.',
    tags: ['RPE', 'RIR', 'Cluster', 'FST-7'],
  },
] as const;
