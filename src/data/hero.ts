export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image?: string;
  imageAlt?: string;
  imageSecondary?: string;
  imageSecondaryAlt?: string;
  placeholderIcon?: string;
  placeholderLabel?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'entrenamiento',
    eyebrow: 'Entrenamiento',
    title: 'Entrena con Luisa',
    description:
      'Protocolos personalizados de hipertrofia y fuerza. Tren inferior pesado, espalda alta y hombro, con seguimiento cercano.',
    primaryLabel: 'Reservar sesión',
    primaryHref: '/contacto',
    secondaryLabel: 'Ver planes',
    secondaryHref: '/#planes',
    image: '/img/luisa3.png',
    imageAlt: 'Luisa Gonzales — entrenadora personal TRAINING',
  },
  {
    id: 'protocolo',
    eyebrow: 'Protocolo',
    title: 'Tren inferior pesado. Espalda alta + hombro.',
    description:
      'Periodización por densidad, volumen e intensidad. Progresión controlada por RPE/RIR según tu nivel.',
    primaryLabel: 'Ver enfoque',
    primaryHref: '/#enfoque',
    secondaryLabel: 'Ver planes',
    secondaryHref: '/#planes',
    image: '/img/luisa.png',
    imageAlt: 'Luisa Gonzales entrenando',
  },
  {
    id: 'planes',
    eyebrow: 'Planes',
    title: 'Elige tu nivel de acompañamiento',
    description:
      'START, PRO o PREMIUM. Entrenamiento presencial u online, con ajustes según tu progreso.',
    primaryLabel: 'Ver planes',
    primaryHref: '/#planes',
    secondaryLabel: 'Contacto',
    secondaryHref: '/contacto',
    image: '/img/luisa2.png',
    imageAlt: 'Luisa Gonzales — coach TRAINING',
  },
];
