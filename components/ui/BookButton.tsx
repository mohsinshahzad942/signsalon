import { bookingAction } from "@/lib/links";
import { TrackedLink } from "./TrackedLink";
import { WhatsAppIcon } from "./Icons";
import { Phone } from "lucide-react";

type Props = {
  location: string;
  label?: string;
  message?: string;
  variant?: "primary" | "ghost" | "light";
  className?: string;
};

/**
 * The one booking button used everywhere. Opens WhatsApp with a prefilled,
 * URL-encoded message when a WhatsApp number is configured; otherwise calls.
 */
export function BookButton({ location, label = "Book Your Appointment", message, variant = "primary", className = "" }: Props) {
  const action = bookingAction(message);
  return (
    <TrackedLink
      href={action.href}
      external={action.external}
      event={action.channel === "whatsapp" ? "whatsapp_click" : "phone_click"}
      location={`book:${location}`}
      className={`btn btn-${variant} ${className}`}
      data-channel={action.channel}
      also={{ event: "booking_click", params: { channel: action.channel } }}
    >
      {action.channel === "whatsapp" ? <WhatsAppIcon className="h-4 w-4" /> : <Phone className="h-4 w-4" strokeWidth={1.8} />}
      {label}
    </TrackedLink>
  );
}
