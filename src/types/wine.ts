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
  /** Detail page (/vinos/:slug) texts, verbatim from the winery's catalog. Without it the page
   *  shows `description` only. */
  ficha?: WineFicha;
}

export interface WineFicha {
  descripcion: string;
  aromas: string;
  sabores: string;
  maridaje?: string;
}

export interface WineCategoryInfo {
  id: WineCategory;
  label: string;
  /** Short line description (shown in the wines grid). */
  description: string;
}
