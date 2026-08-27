export interface Product {
  id: string;
  name: string;
  category: 'proteina' | 'creatina' | 'pre-entreno' | 'aminoacidos' | 'vitaminas' | 'accesorios';
  price: number;
  originalPrice?: number;
  description: string;
  weight: string;
  brand: string;
  featured?: boolean;
  badge?: string;
  /** Ruta de imagen en /public — opcional */
  image?: string;
}

export const categories = [
  { id: 'proteina', label: 'Proteínas', icon: '💪' },
  { id: 'creatina', label: 'Creatinas', icon: '⚡' },
  { id: 'pre-entreno', label: 'Pre-entrenos', icon: '🔥' },
  { id: 'aminoacidos', label: 'Aminoácidos', icon: '🧬' },
  { id: 'vitaminas', label: 'Vitaminas y bienestar', icon: '🌿' },
  { id: 'accesorios', label: 'Accesorios deportivos', icon: '🏋️' },
] as const;

export const products: Product[] = [
  {
    id: 'whey-gold-2kg',
    name: 'Whey Protein Gold 2kg',
    category: 'proteina',
    price: 189000,
    originalPrice: 220000,
    description: 'Proteína de suero de leche de alta calidad. 24g de proteína por porción. Ideal para ganar masa muscular.',
    weight: '2 kg',
    brand: 'Gold Standard',
    featured: true,
    badge: 'Más vendido',
    image: '/img/products/proteina.png',
  },
  {
    id: 'whey-isolate-1kg',
    name: 'Whey Isolate Premium 1kg',
    category: 'proteina',
    price: 145000,
    description: 'Proteína aislada de rápida absorción. Baja en carbohidratos y grasas. Sabor chocolate.',
    weight: '1 kg',
    brand: 'MuscleTech',
    featured: true,
    image: '/img/products/proteina.png',
  },
  {
    id: 'caseina-908g',
    name: 'Caseína Micelar 908g',
    category: 'proteina',
    price: 125000,
    description: 'Proteína de liberación lenta. Perfecta para tomar antes de dormir y recuperación nocturna.',
    weight: '908 g',
    brand: 'Optimum',
    image: '/img/products/proteina.png',
  },
  {
    id: 'creatina-monohidrato',
    name: 'Creatina Monohidrato 300g',
    category: 'creatina',
    price: 65000,
    originalPrice: 78000,
    description: 'Creatina pura micronizada. Aumenta fuerza, potencia y volumen muscular.',
    weight: '300 g',
    brand: 'Cellucor',
    featured: true,
    badge: 'Oferta',
    image: '/img/products/creatina.png',
  },
  {
    id: 'creatina-hcl',
    name: 'Creatina HCL 120 cápsulas',
    category: 'creatina',
    price: 89000,
    description: 'Creatina en cápsulas de fácil digestión. Sin necesidad de fase de carga.',
    weight: '120 caps',
    brand: 'Kaged',
    image: '/img/products/creatina.png',
  },
  {
    id: 'pre-c4',
    name: 'C4 Original Pre-Workout',
    category: 'pre-entreno',
    price: 115000,
    description: 'Energía explosiva y enfoque mental. Con beta-alanina y cafeína.',
    weight: '195 g',
    brand: 'Cellucor',
    featured: true,
    image: '/img/products/pre-entreno.png',
  },
  {
    id: 'pre-ghost',
    name: 'Ghost Legend Pre-Workout',
    category: 'pre-entreno',
    price: 135000,
    description: 'Fórmula transparente con ingredientes patentados. Sabor Warheads Sour Watermelon.',
    weight: '270 g',
    brand: 'Ghost',
    image: '/img/products/pre-entreno.png',
  },
  {
    id: 'multivitamin',
    name: 'Multivitamínico Sport 90 tabs',
    category: 'vitaminas',
    price: 55000,
    description: 'Complejo vitamínico diseñado para atletas. Con zinc, magnesio y vitamina D.',
    weight: '90 tabs',
    brand: 'Optimum',
    image: '/img/products/vitaminas.png',
  },
  {
    id: 'omega-3',
    name: 'Omega 3 Fish Oil 180 caps',
    category: 'vitaminas',
    price: 48000,
    description: 'Ácidos grasos esenciales para salud cardiovascular y articulaciones.',
    weight: '180 caps',
    brand: 'NOW Foods',
    image: '/img/products/vitaminas.png',
  },
  {
    id: 'bcaa',
    name: 'BCAA 2:1:1 400g',
    category: 'aminoacidos',
    price: 72000,
    description: 'Aminoácidos ramificados para recuperación muscular y reducir fatiga.',
    weight: '400 g',
    brand: 'Scivation',
    image: '/img/products/aminoacidos.png',
  },
  {
    id: 'shaker',
    name: 'Shaker Pro 700ml',
    category: 'accesorios',
    price: 25000,
    description: 'Shaker con compartimento para suplementos. Libre de BPA.',
    weight: '700 ml',
    brand: 'Training',
    image: '/img/products/accesorios.png',
  },
  {
    id: 'guantes',
    name: 'Guantes de Gimnasio',
    category: 'accesorios',
    price: 35000,
    description: 'Guantes acolchados con agarre antideslizante. Tallas S, M, L.',
    weight: '—',
    brand: 'Harbinger',
    image: '/img/products/accesorios.png',
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
