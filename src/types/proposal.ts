export interface Proposal {
  id: string;
  title: string;
  summary: string;
  includes: string[];
  duration?: string;
  price?: string;
}

export interface MenuSection {
  category: string;
  dishes: string[];
  note?: string;
}

/** One piece of the Reservas "Sobremesa" sentence: words, or a small inline photo. */
export type SobremesaPart = string | { photo: string; src?: string };

export interface Sobremesa {
  eyebrow: string;
  /** The sentence in order; text parts are split into words for the scroll fill. */
  parts: SobremesaPart[];
  /** Small cue under the block, pointing to the proposals. */
  cue: string;
}
