"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { BookButton } from "@/components/ui/BookButton";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { business } from "@/data/business";
import { telUrl } from "@/lib/links";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[var(--ease-luxe)] ${
        scrolled
          ? "border-b border-midnight/8 bg-ivory/80 py-2.5 shadow-[0_10px_40px_-24px_rgba(20,28,58,.35)] backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-8">
        <a href="#home" aria-label={`${business.name}, back to top`} className="rounded-lg">
          <Logo compact={scrolled} />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-[0.8rem] font-medium tracking-[0.14em] text-midnight/80 uppercase transition-colors hover:text-midnight"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <TrackedLink
            href={telUrl}
            event="phone_click"
            location="nav"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-midnight/15 text-midnight transition hover:border-midnight md:inline-flex"
            aria-label={`Call ${business.name} on ${business.phone.display}`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.8} />
          </TrackedLink>
          <BookButton location="nav" label="Book" className="!min-h-11 !px-5 sm:hidden" />
          <BookButton location="nav" label="Book Appointment" className="!min-h-11 hidden sm:inline-flex" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-midnight lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-6 w-6" strokeWidth={1.6} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-midnight px-6 pt-5 pb-10 text-ivory"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo tone="light" />
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                autoFocus
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-14 flex flex-col gap-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6 }}
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="display block py-2 text-5xl text-ivory">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-3">
              <BookButton location="mobile-menu" variant="light" className="w-full" />
              <TrackedLink href={telUrl} event="phone_click" location="mobile-menu" className="btn w-full border border-ivory/25 text-ivory">
                <Phone className="h-4 w-4" /> {business.phone.display}
              </TrackedLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
