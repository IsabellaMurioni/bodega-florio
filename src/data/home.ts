import type { Commitment, Metric } from '@/types';

// R4 home copy. Texts marked "placeholder" are provisional until isa confirms them.

export const homeHero = {
  /** Two display words, centered with the paragraph; they rise faster than the photo. */
  words: ['Bodega', 'Florio'] as [string, string],
  text: 'La tierra que hizo el vino, y el vino que hizo la casa. Desde 1912 en Cruz de Piedra, Maipú.',
  photoLabel: 'Viñedos de la bodega con la Cordillera',
  band: {
    title: 'Más de cien años de oficio',
    cta: { label: 'Nuestra historia', to: '/enoturismo#historia' },
  },
};

export const homeEnoturismo = {
  titleLines: ['Una bodega', 'para descubrir', 'entre viñedos'],
  text: 'Recorré la bodega, caminá entre las hileras y terminá con una degustación guiada de nuestros estilos, de los generosos a los espumantes.',
  cta: { label: 'Descubrí el enoturismo', to: '/enoturismo' },
  // Alt text per slide, in order; the media are assets/images/enoturismo-carrusel/<n>.webp
  // (or <n>.mp4 + <n>-poster.webp for a video), n starting at 1.
  slides: [
    'Auto antiguo en el salón de la bodega',
    'Revista antigua de Florio entre botellas de la casa',
    'Visita guiada por la bodega',
    'Manos sosteniendo un racimo de uvas tintas en el viñedo',
    'Cava subterránea con botellas y barricas',
  ],
};

export const homeWineLines = {
  titleLines: ['Nuestros', 'vinos'],
  eyebrow: 'Línea',
  cta: 'Descubrir',
};

export const homePassion = {
  titleLines: ['Pasión', 'por el', 'vino'], // placeholder
  eyebrow: 'Hecho a mano desde 1912',
  text: 'De los generosos que nos dieron nombre a los varietales de guarda, cada vino de la familia Florio se elabora en pequeños lotes, pensado para acompañar una mesa o una sobremesa larga.',
  bottles: ['Dolce Florio Rosado', 'Marsala', 'Malbec'],
};

export const homeGastronomy = {
  bigTitle: 'Gastronomía',
  eyebrow: 'Restaurante',
  titleLines: ['Una mesa', 'entre los viñedos'],
  text: 'Cocina de estación, productos de la zona y nuestros vinos en la mesa. Reservá tu lugar para almorzar en la bodega.', // placeholder
  cta: { label: 'Reservar mesa', to: '/restaurante' },
  // Alt texts for the three media (photos and a muted loop video, in assets/images/gastronomia).
  photos: {
    large: 'Entrada del restaurante de la bodega',
    small: 'Empanadas y una copa de vino tinto en la galería',
    medium: 'Plato de carne con papas fritas y ensalada',
  },
};

/** Vinoteca Florio section; address, hours and contacts live in data/contact (vinoteca). */
export const homeVinoteca = {
  eyebrow: 'Vinoteca Florio',
  titleLines: ['De Maipú a La Boca'],
  // Approximate road distance Maipú - Buenos Aires.
  distance: '1.050 km',
  photo: 'Fachada de la vinoteca en La Boca',
};

// Pre-redesign data, kept for reuse in later steps.

export const commitments: Commitment[] = [
  {
    title: 'Con la tierra',
    text: 'Cuidamos el medioambiente, a nuestra gente y a la comunidad que nos rodea.',
  },
  {
    title: 'Con la mejora constante',
    text: 'Buscamos innovar cosecha tras cosecha, sin perder lo que nos define.',
  },
  { title: 'Con el equipo', text: 'Trabajamos juntos para sostener la calidad de siempre.' },
  { title: 'Con la verdad', text: 'Comunicamos de forma clara y honesta, sin atajos.' },
];

export const metrics: Metric[] = [
  { value: 1912, suffix: '', label: 'Año de fundación' },
  { value: 50000, suffix: '+', label: 'Visitantes recibidos', isSample: true },
  { value: 22, suffix: '', label: 'Etiquetas propias' },
];
