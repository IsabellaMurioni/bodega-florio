import { wines } from '@/data/wines';
import { contactReasons } from '@/data/contact';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { BookingBandContent, ExperienceStep } from '@/types';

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

const turismo = contactReasons.find((reason) => reason.id === 'turismo');

/** "Horarios y reserva" band on Enoturismo: hours, phone (call or WhatsApp) and online booking. */
export const enoturismoBooking: BookingBandContent = {
  title: 'Horarios y reserva',
  titleFit: 9.5,
  channels: [
    {
      label: 'Horarios',
      icon: 'clock',
      // TODO: Sunday hours, duration and price are pending confirmation from the winery.
      lines: [
        'Lun a sáb · 10 a 18 hs',
        'Visitas en español e inglés',
        'Domingo, duración y precio a confirmar',
      ],
    },
    ...(turismo
      ? [
          {
            label: 'Teléfono',
            icon: 'phone' as const,
            actions: [
              { label: turismo.whatsapp, href: `tel:${turismo.whatsapp}` },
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
