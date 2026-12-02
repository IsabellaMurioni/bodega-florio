import { useMatches } from 'react-router';

/** True on routes flagged with `handle: { noHero: true }` (no full-bleed hero under the nav). */
export function useNoHero() {
  return useMatches().some((match) => (match.handle as { noHero?: boolean } | undefined)?.noHero);
}

export type PageTheme = 'bordeaux' | 'bordeaux-top' | 'light';

/**
 * Page theme from the route handle, if any: `theme: 'bordeaux'` (whole page on bordeaux) or
 * `theme: 'bordeaux-top'` (only the top block is bordeaux, e.g. /contacto: the nav behaves as on
 * bordeaux pages while the rest of the page stays white) or
 * `theme: 'light'` (white hero under the transparent nav, so the nav starts in bordeaux).
 */
export function usePageTheme() {
  return useMatches()
    .map((match) => (match.handle as { theme?: PageTheme } | undefined)?.theme)
    .find(Boolean);
}
