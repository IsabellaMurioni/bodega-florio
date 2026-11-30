import { contactReasons } from '@/data/contact';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { BookingChannel, MenuSection, Proposal, Sobremesa } from '@/types';

/** Reservas intro: a large sentence with three small inline photos, filled in on scroll. */
export const reservasSobremesa: Sobremesa = {
  eyebrow: 'Restaurante Florio',
  parts: [
    'Una mesa larga,',
    { photo: 'Mesa larga puesta entre los viñedos' },
    'un vino de la casa',
    { photo: 'Copa de vino Florio' },
    'y una tarde',
    { photo: 'Atardecer sobre los viñedos' },
    'que no termina.',
  ],
  cue: 'Nuestras propuestas',
};

/** Restaurant phone, shown as written locally and dialled in international format. */
export const restaurantPhone = { display: '261 661 4184', tel: '+542616614184' };

const comedor = contactReasons.find((reason) => reason.id === 'comedor');

/** "Reservá tu mesa" band on Reservas: the three booking channels as a row of cells. */
export const reservasBooking: {
  titleLines: string[];
  channels: BookingChannel[];
  wideTitle: boolean;
} = {
  titleLines: ['Reservá tu mesa'],
  wideTitle: true,
  channels: [
    {
      label: 'Llamar',
      icon: 'phone',
      detail: restaurantPhone.display,
      href: `tel:${restaurantPhone.tel}`,
    },
    ...(comedor
      ? [
          {
            label: 'WhatsApp',
            icon: 'whatsapp' as const,
            detail: 'Respuesta rápida',
            href: buildWhatsAppUrl(
              comedor.whatsapp,
              'Hola, quiero reservar una mesa en el restaurante de Bodega Florio.',
            ),
            external: true,
          },
        ]
      : []),
    { label: 'Online', icon: 'online', detail: 'Vía WineObs', href: WINEOBS_URL, external: true },
  ],
};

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
