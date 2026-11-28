import type { MenuSection, Proposal } from '@/types';

export const reservasHero = {
  eyebrow: 'Restaurante Florio',
  title: 'Reservas',
  photoLabel: 'Mesa puesta en el comedor, entre los viñedos',
};

export const reservasIntro = 'Una mesa entre los viñedos, en Cruz de Piedra, Maipú.';

/** Restaurant phone, shown as written locally and dialled in international format. */
export const restaurantPhone = { display: '261 661 4184', tel: '+542616614184' };

// TODO: includes, duration and price are pending confirmation from the winery.
export const proposals: Proposal[] = [
  {
    id: 'tour-almuerzo',
    title: 'Tour + Almuerzo',
    summary: 'Recorrido por la bodega seguido de un almuerzo en el comedor.',
    includes: [],
  },
  {
    id: 'cata',
    title: 'Cata guiada',
    summary: 'Degustación de nuestros vinos de la mano de un anfitrión.',
    includes: [],
  },
  {
    id: 'evento-privado',
    title: 'Evento privado',
    summary: 'El espacio completo para tu celebración o reunión de trabajo.',
    includes: [],
  },
];

// TODO: dishes pending (menu not yet provided).
export const menuSections: MenuSection[] = [
  { category: 'Entradas', dishes: [] },
  { category: 'Principales', dishes: [] },
  { category: 'Postres', dishes: [], note: 'Maridaje con Marsala Florio' },
];
