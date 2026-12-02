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

/** A link inside a booking cell: plain (e.g. a phone number) or a small gold-outline pill. */
export interface BookingAction {
  label: string;
  href: string;
  external?: boolean;
  pill?: boolean;
}

/**
 * A cell in a booking band. With `href` the whole cell is the link; without it the cell holds
 * info `lines` and/or its own `actions` (e.g. Enoturismo's Horarios and Teléfono).
 */
export interface BookingChannel {
  label: string;
  icon: 'phone' | 'whatsapp' | 'online' | 'clock' | 'shop' | 'pin' | 'social';
  /** Small status pill under the label, e.g. "Abierto ahora" (`on` lights its dot). */
  badge?: { label: string; on: boolean };
  /** Small line under the label, e.g. the phone number. */
  detail?: string;
  /** Small info lines under the label. */
  lines?: string[];
  actions?: BookingAction[];
  /**
   * Stacks the actions right under the label as one column with an even gap (no 44px link
   * boxes, not pinned to the cell's bottom). Used by the Home vinoteca's Contacto cell.
   */
  stack?: boolean;
  href?: string;
  /** Opens in a new tab. */
  external?: boolean;
}

/** Content of a booking band (Reservas, Enoturismo). */
export interface BookingBandContent {
  /** Shown on one line, edge to edge. */
  title: string;
  /** The title's width in em in Krylon (plus a little room); sizes it to fit the line. */
  titleFit: number;
  channels: BookingChannel[];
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
