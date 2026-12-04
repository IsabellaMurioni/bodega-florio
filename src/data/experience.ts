import { contactReasons } from '@/data/contact';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { BookingBandContent, ExperienceStep } from '@/types';

const FOUNDED = 1912;

export const enoturismoHero = {
  eyebrow: 'Maipú · Mendoza',
  title: 'Enoturismo',
  photoLabel: 'La fachada de Bodega Florio',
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
  photoLabel: 'Retrato antiguo junto a los vinos de la casa',
};

/**
 * Big numbers band. Years of history follow the calendar. `prefix`/`suffix` wrap the number
 * (+100k) and `grouped` adds the thousands dot (100.000); the year must not get one.
 */
export const enoturismoStats: {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  grouped?: boolean;
}[] = [
  { value: FOUNDED, label: 'Año de fundación' },
  { value: new Date().getFullYear() - FOUNDED, label: 'Años de historia' },
  // Figure given by isa (04/12/2026).
  { value: 100, label: 'Visitantes anuales', prefix: '+', suffix: 'k' },
];

export const experienceTitle = 'Visitas y experiencias';

export const experienceSteps: ExperienceStep[] = [
  {
    n: '01',
    title: 'Caminata por el viñedo',
  },
  {
    n: '02',
    title: 'Recorrido por la bodega',
  },
  { n: '03', title: 'Degustación guiada' },
  {
    n: '04',
    title: 'Historia regional',
  },
];

const turismo = contactReasons.find((reason) => reason.id === 'turismo');

/** "Horarios y reserva" band on Enoturismo: hours, a WhatsApp button and online booking. */
export const enoturismoBooking: BookingBandContent = {
  title: 'Horarios y reserva',
  titleFit: 9.5,
  channels: [
    {
      label: 'Horarios',
      icon: 'clock',
      // TODO: visit duration and price are still pending confirmation from the winery.
      lines: ['Lun a sáb · 9 a 18 hs', 'Visitas en español e inglés'],
    },
    ...(turismo
      ? [
          {
            label: 'WhatsApp',
            icon: 'whatsapp' as const,
            actions: [
              {
                label: 'Escribinos por WhatsApp',
                href: buildWhatsAppUrl(
                  turismo.whatsapp,
                  'Hola, quiero reservar una visita a Bodega Florio.',
                ),
                external: true,
                pill: true,
              },
            ],
          },
        ]
      : []),
    { label: 'Online', icon: 'online', detail: 'Vía WineObs', href: WINEOBS_URL, external: true },
  ],
};
