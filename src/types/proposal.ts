/** A visit, tasting or meal, shown as a row in the Proposals section (Enoturismo, Restaurante). */
export interface Proposal {
  id: string;
  title: string;
  /** Small label above the title: the family the proposal belongs to. */
  category?: string;
  summary: string;
  /** Extra paragraphs under the summary. */
  details?: string[];
  includes: string[];
  /** Courses of a set menu (Entrada, Principal, Postre). */
  courses?: { label: string; text: string }[];
  /** Wine and what it is paired with (Vinos + Chocolate). */
  pairings?: { wine: string; pairing: string }[];
  /** Closing line after the lists. */
  note?: string;
  duration?: string;
  price?: string;
}

/** A link inside a booking cell: plain (e.g. a phone number) or a small gold-outline pill. */
export interface BookingAction {
  label: string;
  href: string;
  external?: boolean;
  pill?: boolean;
  /** Shows a round icon button instead of text; `label` becomes its accessible name. */
  icon?: 'whatsapp' | 'instagram' | 'mail';
}

/**
 * A cell in a booking band. With `href` the whole cell is the link; without it the cell holds
 * info `lines` and/or its own `actions` (e.g. Enoturismo's Horarios and Teléfono).
 */
export interface BookingChannel {
  label: string;
  icon: 'phone' | 'landline' | 'whatsapp' | 'online' | 'clock' | 'shop' | 'pin' | 'social';
  /** Small status pill under the label, e.g. "Abierto ahora" (`on` lights its dot). */
  badge?: { label: string; on: boolean };
  /** Small line under the label, e.g. the phone number. */
  detail?: string;
  /** Small info lines under the label. */
  lines?: string[];
  actions?: BookingAction[];
  /**
   * Puts the actions right under the label instead of pinned to the cell's bottom (a column
   * of text links, or one row when they are icon buttons). Used by the Home vinoteca's
   * Contacto cell.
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
/** Text, or a small inline pill: a looping muted `video` (with its `poster`) or a photo `src`. */
export type SobremesaPart =
  | string
  | {
      photo: string;
      src?: string;
      video?: string;
      poster?: string;
      /** CSS object-position for the clip, e.g. 'center 65%' (default centered). */
      position?: string;
    };

export interface Sobremesa {
  eyebrow: string;
  /** The sentence in order; text parts are split into words for the scroll fill. */
  parts: SobremesaPart[];
}
