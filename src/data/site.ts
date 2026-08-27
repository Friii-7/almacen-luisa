/** Configuración global del sitio — actualizar con datos reales de Luisa */

export const siteConfig = {
  brand: 'TRAINING',
  tagline: 'Fuerza. Hipertrofia. Evolución.',
  description:
    'Protocolos de entrenamiento avanzado con Luisa Gonzales: tren inferior, espalda alta y hombro. Periodización, seguimiento y productos para potenciar tus resultados.',
};

/** Estadísticas configurables — reemplazar null con valores reales */
export const coachStats = [
  { id: 'clients', label: 'clientes', value: null as number | null, prefix: '+' },
  { id: 'experience', label: 'años de experiencia', value: null as number | null, prefix: '+' },
  { id: 'personalized', label: 'Entrenamiento personalizado', value: null, prefix: '' },
  { id: 'followup', label: 'Seguimiento continuo', value: null, prefix: '' },
] as const;

export function formatStat(stat: (typeof coachStats)[number]): string {
  if (stat.value !== null && stat.prefix === '+') {
    return `${stat.prefix}${stat.value} ${stat.label}`;
  }
  if (stat.value !== null) {
    return `${stat.value} ${stat.label}`;
  }
  if (stat.prefix === '') {
    return stat.label;
  }
  return `[${stat.prefix}${stat.label}]`;
}
