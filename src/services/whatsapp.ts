/** Builds a wa.me link. The phone may include +, spaces or dashes; only digits are kept. */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the prefilled message sent from the contact form. `details` are label/value pairs;
 * empty values are skipped, and so is the message when empty.
 */
export function buildContactMessage(
  reasonLabel: string,
  name: string,
  details: [label: string, value: string][],
  message: string,
): string {
  const lines = details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  const parts = [`Hola, soy ${name}. Les escribo por: ${reasonLabel}.`];
  if (lines.length) parts.push(lines.join('\n'));
  if (message) parts.push(message);
  return parts.join('\n\n');
}
