/**
 * Conversion tracking. Events go to GA4 when NEXT_PUBLIC_GA_ID is set;
 * otherwise they are no-ops. Event names:
 *   whatsapp_click · phone_click · directions_click · booking_click · reviews_click
 */
export type ConversionEvent =
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "booking_click"
  | "reviews_click";

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function track(event: ConversionEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", event, { ...params, transport_type: "beacon" });
  if (process.env.NODE_ENV !== "production") {
    console.debug("[track]", event, params);
  }
}
