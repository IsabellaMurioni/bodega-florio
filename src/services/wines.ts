import { contactReasons } from '@/data/contact';
import { wines } from '@/data/wines';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { Wine, WineCategory } from '@/types';

export function getWinesByCategory(category: WineCategory): Wine[] {
  return wines.filter((wine) => wine.category === category);
}

/** Old detail addresses that now live under a new slug (renamed wines). */
const WINE_SLUG_REDIRECTS: Record<string, string> = {
  'madero-tinto': 'madero-roble-frances',
  'dulce-florio': 'dolce-florio',
  'dulce-florio-rosado': 'dolce-florio-rosado',
};

export function getWineRedirect(slug: string | undefined): string | undefined {
  return slug ? WINE_SLUG_REDIRECTS[slug] : undefined;
}

export function getWineBySlug(slug: string | undefined): Wine | undefined {
  return slug ? wines.find((wine) => wine.id === slug) : undefined;
}

/** Other wines for the detail page: same line first, filled up from the other lines. */
export function getRelatedWines(wine: Wine, count = 4): Wine[] {
  const others = wines.filter((other) => other.id !== wine.id);
  const sameLine = others.filter((other) => other.category === wine.category);
  const rest = others.filter((other) => other.category !== wine.category);
  return [...sameLine, ...rest].slice(0, count);
}

const sales = contactReasons.find((reason) => reason.id === 'minorista');

/** WhatsApp to the sales number with a prefilled message (Industriales are not in the store). */
export const salesWhatsApp = (message: string) =>
  sales ? buildWhatsAppUrl(sales.whatsapp, message) : '/contacto?motivo=compras';

/** A wine's buy button: "Comprar" to its Tienda Nube page, or "Consultar" by WhatsApp to sales. */
export function getBuyLink(wine: Wine): { href: string; label: 'Comprar' | 'Consultar' } {
  return wine.cta === 'consultar'
    ? { href: salesWhatsApp(`Hola, quiero consultar por el ${wine.name}.`), label: 'Consultar' }
    : { href: wine.buyUrl, label: 'Comprar' };
}
