import type { ContactReason } from '@/types';

/** The three reasons shown in the form; each one goes to one of the two WhatsApp numbers. */
export const formReasons = [
  { id: 'visita', label: 'Visita a la bodega', channel: 'turismo' },
  { id: 'restaurante', label: 'Restaurante', channel: 'turismo' },
  { id: 'compras', label: 'Compras y envíos', channel: 'minorista' },
] as const satisfies readonly { id: string; label: string; channel: ContactReason['id'] }[];

export type FormReasonId = (typeof formReasons)[number]['id'];

// Old ?motivo= values still used by links across the site (and older shared URLs).
const legacyReasons: Record<string, FormReasonId> = {
  turismo: 'visita',
  minorista: 'compras',
  mayorista: 'compras',
};

/** Reads ?motivo= into a form reason; unknown or missing values fall back to "visita". */
export function parseFormReason(value: string | null): FormReasonId {
  if (!value) return 'visita';
  const direct = formReasons.find((reason) => reason.id === value);
  return direct?.id ?? legacyReasons[value] ?? 'visita';
}
