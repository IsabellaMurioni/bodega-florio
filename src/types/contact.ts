export interface ContactReason {
  id: 'turismo' | 'minorista';
  label: string;
  /** Number as written locally, e.g. 261 654 2398. */
  display: string;
  /** International format, e.g. +5492616542398 (used for tel: and wa.me). */
  whatsapp: string;
  /** Whether the number has been confirmed by the winery. */
  verified: boolean;
}

export interface Location {
  name: string;
  address: string;
  city: string;
  hours?: string;
  mapsUrl?: string;
  instagram?: string;
}
