/** Build a `tel:` URI from a human-formatted phone number ("+39 0547 29 180" → "tel:+39054729180"). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** WhatsApp click-to-chat links require the number in international format without "+" or spaces. */
export function whatsappHref(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}`;
}

export function mailHref(email: string, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** Show a WhatsApp/phone number grouped for reading ("+393514101074" → "+39 351 410 1074"). */
export function formatMobile(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const m = digits.match(/^(39)(\d{3})(\d{3})(\d+)$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]}` : phone;
}
