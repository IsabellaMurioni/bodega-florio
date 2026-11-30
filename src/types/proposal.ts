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

/** A booking channel shown as a cell in the Reservas booking band. */
export interface BookingChannel {
  label: string;
  icon: 'phone' | 'whatsapp' | 'online';
  /** Small line beside the label, e.g. the phone number. */
  detail: string;
  href: string;
  /** Opens in a new tab. */
  external?: boolean;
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
