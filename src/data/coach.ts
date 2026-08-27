/** Información de Luisa — completar con datos reales */

export const coach = {
  name: 'LUISA',
  title: 'CONOCE A TU COACH',
  photo: '/img/luisa.png',
  photoCoach: '/img/luisa2.png',
  photoAlt: 'Luisa Gonzales — entrenadora personal de TRAINING',
  roles: [
    'Emprendedor(a)',
    '𝑳𝒊𝒄𝒆𝒏𝒄𝒊𝒂𝒕𝒖𝒓𝒂 𝒆𝒏 𝒅𝒆𝒑𝒐𝒓𝒕𝒆𝒔',
  ],
  quote:
    'Mi objetivo es ayudarte a construir una versión más fuerte, saludable y segura de ti. El entrenamiento no se trata únicamente de cambiar tu cuerpo, sino de crear hábitos, disciplina y confianza que puedas mantener en el tiempo.',
  experience: 'Medellín, Colombia',
  certifications: [
    'Licenciatura en deportes',
    'Personal Training',
    'Deportista',
  ],
  specialties: [
    'Tren inferior / Glúteo',
    'Isquiotibiales',
    'Espalda alta + Hombro',
    'Hipertrofia y fuerza',
    'Periodización RPE / RIR',
  ],
  methodology:
    'Periodización por densidad, volumen e intensidad: adaptación → pre-pico → MRV pico → deload. Progresión controlada con RPE/RIR y métodos avanzados (clusters, drop sets, Myo-Reps, FST-7) según tu nivel y objetivos.',
  resultsNote:
    'Resultados obtenidos con clientes — fotografías y testimonios pendientes de autorización.',
};

/** Placeholders para sección de resultados — no usar contenido falso */
export const resultsPlaceholders = {
  beforeAfterSlots: 3,
  testimonialSlots: 3,
};

export interface TestimonialSlot {
  id: string;
  name: string;
  quote: string;
  result: string;
  placeholder: true;
}

export const testimonialSlots: TestimonialSlot[] = [
  {
    id: 't1',
    name: '[Nombre del cliente]',
    quote: '[Testimonio pendiente de autorización]',
    result: '[Resultado obtenido]',
    placeholder: true,
  },
  {
    id: 't2',
    name: '[Nombre del cliente]',
    quote: '[Testimonio pendiente de autorización]',
    result: '[Resultado obtenido]',
    placeholder: true,
  },
  {
    id: 't3',
    name: '[Nombre del cliente]',
    quote: '[Testimonio pendiente de autorización]',
    result: '[Resultado obtenido]',
    placeholder: true,
  },
];
