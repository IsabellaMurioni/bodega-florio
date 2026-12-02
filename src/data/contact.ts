import {
  BODEGA_MAPS_URL,
  INSTAGRAM_BODEGA_URL,
  INSTAGRAM_VINOTECA_URL,
  VINOTECA_MAPS_URL,
} from '@/services/links';
import type { ContactReason, Location } from '@/types';

/** The two contact channels (phone and WhatsApp), confirmed by the winery. */
export const contactReasons: ContactReason[] = [
  {
    id: 'turismo',
    label: 'Turismo y restaurante',
    display: '261 654 2398',
    whatsapp: '+5492616542398',
    verified: true,
  },
  {
    id: 'minorista',
    label: 'Venta minorista y envíos a todo el país',
    display: '261 561 5722',
    whatsapp: '+5492615615722',
    verified: true,
  },
];

export const emails = {
  minorista: 'ventasbodegaflorio@gmail.com',
};

/** The winery's own Instagram (the vinoteca has its own, below). */
export const bodegaInstagram = { handle: '@floriobodega', href: INSTAGRAM_BODEGA_URL };

/**
 * Vinoteca Florio (Buenos Aires), for the Home section. Open every day; `opens`/`closes` are
 * hours in Buenos Aires time and drive the "Abierto ahora" badge.
 * Contacts confirmed by isa (30/11/2026). TODO: address and hours, from the online store, still
 * pending confirmation.
 */
export const vinoteca = {
  name: 'Vinoteca Florio',
  address: 'Av. Don Pedro de Mendoza 1713',
  area: 'La Boca, CABA',
  hours: 'Todos los días, 11 a 18 hs',
  opens: 11,
  closes: 18,
  mapsUrl: VINOTECA_MAPS_URL,
  instagram: { handle: '@vinotecaflorio', href: INSTAGRAM_VINOTECA_URL },
  whatsapp: { display: '+54 9 11 4074 2141', number: '+5491140742141' },
  email: 'vinotecalaboca@gmail.com',
};

export const locations: Location[] = [
  {
    // TODO: exact address and Google Maps link pending.
    name: 'Bodega Florio',
    address: 'Cruz de Piedra, Maipú',
    city: 'Mendoza',
    hours: 'Lunes a sábado, 10 a 18 hs.',
    mapsUrl: BODEGA_MAPS_URL,
  },
  {
    name: 'Vinoteca Florio',
    address: 'Av. Don Pedro de Mendoza 1713, La Boca',
    city: 'CABA',
    hours: 'Todos los días, 11 a 18 hs.',
    instagram: '@vinotecaflorio',
  },
];
