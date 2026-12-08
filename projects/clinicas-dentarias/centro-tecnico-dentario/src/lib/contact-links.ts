// Links for the contact channels of a site without a backend: phone, WhatsApp and email
// (ADR 0007). Every contact button uses these, so the formats stay correct in one place.

/** "tel:" link from a displayed number: "+351 210 000 000" → "tel:+351210000000". */
export function telUrl(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** WhatsApp click-to-chat link, optionally with a prefilled message. */
export function whatsappUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

/** "mailto:" link, optionally with a subject. */
export function mailtoUrl(email: string, subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${email}${query}`;
}
