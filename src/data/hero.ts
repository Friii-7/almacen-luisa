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
    id: 'ropa',
    eyebrow: 'Ropa deportiva',
    title: 'Entrena con actitud',
    description:
      'Prendas cómodas, funcionales y con estilo para rendir al máximo en cada sesión.',
    primaryLabel: 'Ver ropa deportiva',
    primaryHref: '/productos',
    secondaryLabel: 'Explorar tienda',
    secondaryHref: '/#tienda',
    image: '/img/products/ropa-deportiva.png',
    imageAlt: 'Colección de ropa deportiva TRAINING',
  },
  {
    id: 'suplementos',
    eyebrow: 'Suplementación',
    title: 'Proteína y creatina premium',
    description:
      'Fórmulas seleccionadas para apoyar tu masa muscular, fuerza y recuperación post-entreno.',
    primaryLabel: 'Ver proteínas',
    primaryHref: '/productos?categoria=proteina',
    secondaryLabel: 'Ver creatinas',
    secondaryHref: '/productos?categoria=creatina',
    image: '/img/products/proteina.png',
    imageAlt: 'Proteína whey premium',
  },
  {
    id: 'entrenamiento',
    eyebrow: 'Protocolo avanzado',
    title: 'Sesiones personalizadas con Luisa',
    description:
      'Tren inferior pesado, espalda alta y hombro. Periodización con RPE/RIR, seguimiento cercano y resultados reales.',
    primaryLabel: 'Reservar sesión',
    primaryHref: '/contacto',
    secondaryLabel: 'Ver enfoque',
    secondaryHref: '/#enfoque',
    image: '/img/luisa3.png',
    imageAlt: 'Luisa Gonzales — entrenadora personal TRAINING',
  },
];
