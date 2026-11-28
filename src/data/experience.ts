import { wines } from '@/data/wines';
import type { ExperienceStep, VisitHours } from '@/types';

const FOUNDED = 1912;

export const enoturismoHero = {
  eyebrow: 'Maipú · Mendoza',
  title: 'Enoturismo',
  photoLabel: 'Visitantes recorriendo el viñedo',
};

// Historia: rewritten from the old site's text, no facts added.
export const historia = {
  eyebrow: 'Nuestra historia',
  titleLines: ['Una historia', 'desde 1912'],
  paragraphs: [
    'Bodega Florio fue fundada en 1912 por Antonio Florio, un inmigrante italiano que trajo su tradición vitivinícola a Mendoza.',
    'Con los años se sumaron dos familias argentinas, que ampliaron la gama de la casa: vinos dulces naturales, varietales tintos, vinos de guarda y espumantes.',
    'Más tarde, la bodega abrió sus puertas al turismo, con recorridos, degustaciones y experiencias.',
  ],
  photoLabel: 'La fachada histórica de la bodega',
};

/** Big numbers band. Years of history and the wine count follow the calendar and the catalog. */
export const enoturismoStats = [
  { value: FOUNDED, label: 'Año de fundación' },
  { value: new Date().getFullYear() - FOUNDED, label: 'Años de historia' },
  { value: wines.length, label: 'Vinos' },
];

export const experienceTitle = 'La experiencia';

export const experienceSteps: ExperienceStep[] = [
  {
    n: '01',
    title: 'Caminata por el viñedo',
    text: 'Guiada, entre las hileras y con vista a la Cordillera.',
  },
  {
    n: '02',
    title: 'Recorrido por la bodega',
    text: 'El proceso productivo, de la cosecha a la botella.',
  },
  { n: '03', title: 'Degustación guiada', text: 'Un recorrido por nuestros distintos estilos.' },
  {
    n: '04',
    title: 'Historia y productos regionales',
    text: 'La historia de la familia Florio y una selección local.',
  },
];

export const visitHours: VisitHours = {
  days: 'Lunes a sábado, de 10 a 18 hs.',
  languages: 'Visitas guiadas en español e inglés.',
  pending: 'Confirmar domingos, duración y precio.',
};
