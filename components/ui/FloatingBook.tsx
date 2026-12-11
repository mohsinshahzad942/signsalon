"use client";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { bookingAction } from "@/lib/links";
import { track } from "@/lib/analytics";
import { WhatsAppIcon } from "./Icons";

/** Floating booking button on every page: WhatsApp when configured, otherwise call. */
export function FloatingBook() {
  const action = bookingAction();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const isWa = action.channel === "whatsapp";
  return (
    <a
      href={action.href}
      {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => {
        track(isWa ? "whatsapp_click" : "phone_click", { location: "floating" });
        track("booking_click", { location: "floating", channel: action.channel });
      }}
      aria-label={isWa ? "Book on WhatsApp" : "Call to book"}
      className={`group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full pr-0 pl-0 text-white shadow-[0_18px_40px_-12px_rgba(20,28,58,.6)] transition-all duration-700 ease-[var(--ease-luxe)] md:right-7 md:bottom-7 ${
        isWa ? "bg-[#1f8f55] hover:bg-[#187a48]" : "bg-midnight hover:bg-rose"
      } ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <span className="flex h-14 w-14 items-center justify-center">
        {isWa ? <WhatsAppIcon className="h-6 w-6" /> : <Phone className="h-5 w-5" />}
      </span>
      <span className="max-w-0 overflow-hidden pr-0 text-sm font-semibold whitespace-nowrap transition-all duration-500 group-hover:max-w-[12rem] group-hover:pr-5 md:max-w-[12rem] md:pr-5">
        {isWa ? "Book on WhatsApp" : "Call to book"}
      </span>
    </a>
  );
}
