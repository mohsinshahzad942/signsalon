import { business } from "@/data/business";

/** WhatsApp deep link with the configured, URL-encoded booking message. */
export function whatsappUrl(message: string = business.whatsapp.message): string | null {
  const n = business.whatsapp.number.replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

export const telUrl = `tel:${business.phone.e164}`;

/**
 * The primary booking action. WhatsApp when a WhatsApp number is configured,
 * otherwise a phone call, so booking buttons always work.
 */
export function bookingAction(message?: string) {
  const wa = whatsappUrl(message);
  return wa
    ? { href: wa, channel: "whatsapp" as const, external: true }
    : { href: telUrl, channel: "phone" as const, external: false };
}

export function serviceEnquiry(serviceName: string) {
  return `Hello Sign Ladies Salon, I would like to enquire about booking ${serviceName}. Please share your available timings.`;
}
