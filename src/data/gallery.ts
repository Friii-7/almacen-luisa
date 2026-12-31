export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: '/img/galeria/01.jpg',
    alt: 'Sesión de fotos TRAINING — pose de espalda',
    caption: 'Fuerza y postura',
  },
  {
    id: 'g2',
    src: '/img/galeria/02.jpg',
    alt: 'Sesión de fotos TRAINING — trabajo de core',
    caption: 'Control y definición',
  },
  {
    id: 'g3',
    src: '/img/galeria/03.jpg',
    alt: 'Sesión de fotos TRAINING — detalle de espalda',
    caption: 'Espalda y presencia',
  },
  {
    id: 'g4',
    src: '/img/galeria/04.jpg',
    alt: 'Sesión de fotos TRAINING — pose de pie',
    caption: 'Físico trabajado',
  },
  {
    id: 'g5',
    src: '/img/galeria/05.jpg',
    alt: 'Sesión de fotos TRAINING — movilidad',
    caption: 'Movilidad',
  },
  {
    id: 'g6',
    src: '/img/galeria/06.jpg',
    alt: 'Sesión de fotos TRAINING — estilo',
    caption: 'Estilo TRAINING',
  },
];
