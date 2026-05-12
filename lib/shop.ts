/** Salon məlumatları — WhatsApp nömrəsini özünüzlə əvəz edin */
export const SHOP = {
  name: "Qara & Qızıl",
  tagline: "Klassik zəriflik, müasir kəsim.",
  addressLine1: "Bakı, Nəsimi rayonu",
  cityStateZip: "Azərbaycan",
  phoneDisplay: "+994 50 000 00 00",
  phoneTel: "+994500000000",
  whatsappE164: "994500000000",
  email: "info@barber.demo",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SHOP.whatsappE164}`;
  if (message == null || message === "") return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
