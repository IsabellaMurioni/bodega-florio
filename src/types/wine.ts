export type WineCategory = 'generosos' | 'espumante' | 'tintos' | 'dulces' | 'industriales';

export interface Wine {
  id: string;
  name: string;
  category: WineCategory;
  description: string;
  /** Short summary for the slider and grid (max ~140 characters, from the description). */
  summary: string;
  image?: string;
  cta: 'comprar' | 'consultar';
  buyUrl: string;
  /** Content still to be confirmed by the winery. */
  pending?: string;
  /** Detail page (/vinos/:slug) data. All optional: a field is only rendered once it is confirmed. */
  alcohol?: string;
  vintage?: string;
  varietal?: string;
  servingTemp?: string;
  pairing?: string;
  tastingNotes?: WineTastingNotes;
  /** Extra technical sheet rows (e.g. { label: 'Crianza', value: '12 meses en roble' }). */
  tech?: WineTechRow[];
}

export interface WineTastingNotes {
  vista?: string;
  nariz?: string;
  boca?: string;
}

export interface WineTechRow {
  label: string;
  value: string;
}

export interface WineCategoryInfo {
  id: WineCategory;
  label: string;
  /** Short line description (shown in the wines grid). */
  description: string;
}
