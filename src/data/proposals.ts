import { contactReasons } from '@/data/contact';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { BookingBandContent, Proposal, Sobremesa } from '@/types';
import mesaPoster from '@/assets/images/restaurante/1-poster.webp';
import mesaVideo from '@/assets/images/restaurante/1.mp4';
import vinoPoster from '@/assets/images/restaurante/2-poster.webp';
import vinoVideo from '@/assets/images/restaurante/2.mp4';
import tardePoster from '@/assets/images/restaurante/3-poster.webp';
import tardeVideo from '@/assets/images/restaurante/3.mp4';

/** Reservas intro: a large sentence with three small inline looping videos, filled in on scroll. */
export const reservasSobremesa: Sobremesa = {
  eyebrow: 'Restaurante Florio',
  parts: [
    'Una mesa larga,',
    { photo: 'Mesa larga puesta entre los viñedos', video: mesaVideo, poster: mesaPoster },
    'un vino de la casa',
    { photo: 'Copa de vino Florio', video: vinoVideo, poster: vinoPoster, position: 'center 58%' },
    'y una tarde',
    {
      photo: 'Atardecer sobre los viñedos',
      video: tardeVideo,
      poster: tardePoster,
      position: 'center 35%',
    },
    'que no termina.',
  ],
};

/** Restaurant phone, shown as written locally and dialled in international format. */
export const restaurantPhone = { display: '261 661 4184', tel: '+542616614184' };

// Restaurant bookings go through the "Turismo y restaurante" WhatsApp.
const comedor = contactReasons.find((reason) => reason.id === 'turismo');

/** "Reservá tu mesa" band on Reservas: the three booking channels as a row of cells. */
export const reservasBooking: BookingBandContent = {
  title: 'Reservá tu mesa',
  titleFit: 7.9,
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

// Proposals sent by isa (04/12/2026). No prices on the site (isa's rule). Visits and tastings
// live on Enoturismo; meals and the breakfast on Restaurante.

/** Enoturismo: visits, tastings and the wine + chocolate pairings. */
export const visitProposals: Proposal[] = [
  {
    id: 'visita-dinamica',
    category: 'Visitas y degustaciones',
    title: 'Visita Dinámica',
    summary: 'Una propuesta perfecta para vivir la esencia de nuestra bodega.',
    includes: ['Visita guiada en viñedos y bodega.', 'Degustación de 3 vinos.'],
  },
  {
    id: 'experiencia-siciliana',
    category: 'Visitas y degustaciones',
    title: 'Experiencia Siciliana',
    summary:
      'Disfrutá de un recorrido por nuestros viñedos y bodega, con una degustación de 4 vinos acompañados de 3 empanadas mendocinas.',
    includes: [
      'Recorrido por viñedos y bodega.',
      'Degustación de 4 vinos.',
      '3 empanadas mendocinas.',
    ],
  },
  {
    id: 'viaje-al-origen',
    category: 'Vinos + Chocolate',
    title: 'Viaje al Origen',
    summary: 'Cata guiada de 4 vinos + 4 piezas de chocolate.',
    includes: [],
    pairings: [
      { wine: 'Dolce Blanco', pairing: 'Chocolate blanco' },
      { wine: 'Espumante', pairing: 'Hoja de olivo 70% con sal marina' },
      { wine: 'Marsala', pairing: 'Hoja de vid 70%' },
      { wine: 'Mistela', pairing: 'Barrica de chocolate' },
    ],
    note: 'Cierre: pasta de aceitunas en cuchara de chocolate.',
  },
  {
    id: 'aventura-gourmet',
    category: 'Vinos + Chocolate',
    title: 'Aventura Gourmet',
    summary: 'Incluye todo lo de la experiencia Viaje al Origen, más:',
    includes: [
      'Helado de sambayón.',
      'Degustación con cuchara de chocolate.',
      'Una experiencia más premium.',
    ],
    note: 'Consultas y reservas por WhatsApp. Cupos limitados.',
  },
];

const menuExtras = 'También incluye: visita guiada y degustación de 4 vinos.';

/** Restaurante: the two set menus and the breakfast. */
export const diningProposals: Proposal[] = [
  {
    id: 'menu-florio',
    category: 'Experiencias gastronómicas',
    title: 'Menú Florio',
    summary: 'Menú de 3 pasos maridado.',
    includes: [],
    courses: [
      { label: 'Entrada', text: '1 empanada mendocina casera con vino Moscato.' },
      {
        label: 'Principal',
        text: 'Pollo al disco o canelones de ricota y verdura con salsa filetto, acompañado de vino Malbec o vino dulce natural.',
      },
      {
        label: 'Postre',
        text: 'Helado artesanal elaborado con nuestros vinos con una copa de espumante.',
      },
    ],
    note: menuExtras,
  },
  {
    id: 'menu-madero',
    category: 'Experiencias gastronómicas',
    title: 'Menú Madero',
    summary: 'Almuerzo íntimo en nuestra cava privada subterránea.',
    details: ['Antiguas piletas acondicionadas para un momento único y exclusivo.'],
    includes: [],
    courses: [
      { label: 'Entrada', text: '1 empanada de carne mendocina con Moscato.' },
      {
        label: 'Principal',
        text: 'Medallón de lomo en reducción de vino con timbal de arroz y verduras caramelizadas con vino Malbec o vino dulce natural.',
      },
      {
        label: 'Postre',
        text: 'Degustación de helados artesanales elaborados con nuestros vinos con copa de espumante.',
      },
    ],
    note: menuExtras,
  },
  {
    id: 'desayuno',
    category: 'Desayuno',
    title: 'Desayuno en Bodega Florio',
    summary: '¡Vení y empezá el día distinto! Desayuná en Bodega Florio.',
    includes: [
      'Deliciosa tortita de hoja.',
      'Medialuna mantecosa.',
      'Tostadas de campo con quesos y dulces regionales.',
      'Jugo y agua fresca libre.',
      'Infusiones libres: café, té, mate cocido y café con leche.',
      'Visita guiada.',
      'Degustación.',
    ],
    note: 'Además de desayunar con nosotros, conocerás nuestra bodega y sus secretos. ¡Tu día perfecto te espera!',
  },
];
