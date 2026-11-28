import { wines } from '@/data/wines';
import type { Wine, WineCategory } from '@/types';

export function getWinesByCategory(category: WineCategory): Wine[] {
  return wines.filter((wine) => wine.category === category);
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

/** Where a wine's "Comprar" button goes: its Tienda Nube link, or wholesale contact for Industriales. */
export function getBuyLink(wine: Wine): { to?: string; href?: string } {
  return wine.category === 'industriales'
    ? { to: '/contacto?motivo=mayorista' }
    : { href: wine.buyUrl };
}
