"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { gallery } from "@/data/business";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setActive((a) => (a === null ? a : (a + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (active === null) return;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const photo = active !== null ? gallery[active] : null;

  return (
    <section id="gallery" className="relative py-24 md:py-36" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 id="gallery-title" className="display mt-5 text-[clamp(2.6rem,5.4vw,4.8rem)] text-midnight">
              The art of <em className="text-rose">feeling beautiful</em>
            </h2>
          </div>
          <p className="max-w-sm text-muted">Hair, makeup, nails, lashes and skin: a glimpse of the looks and treatments you can book with us. Tap any image to view it full screen.</p>
        </Reveal>

        <div className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-3 [&>*]:mb-3 sm:[&>*]:mb-5">
          {gallery.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08} className="break-inside-avoid">
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setActive(i);
                }}
                className="group relative block w-full overflow-hidden rounded-[24px] bg-sand text-left [perspective:900px]"
                aria-label={`View full screen: ${p.alt}`}
              >
                <motion.div layoutId={reduce ? undefined : `photo-${i}`} className="overflow-hidden rounded-[24px]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
                  />
                </motion.div>
                <span className="absolute inset-0 rounded-[24px] bg-gradient-to-t from-midnight/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute right-4 bottom-4 inline-flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-ivory/90 text-midnight opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {photo && active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-midnight/95 p-4 backdrop-blur-md md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.figure
              layoutId={reduce ? undefined : `photo-${active}`}
              className="relative max-h-full overflow-hidden rounded-[20px]"
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="100vw"
                className="max-h-[82vh] w-auto object-contain"
              />
            </motion.figure>
            <p className="pointer-events-none absolute inset-x-0 bottom-5 px-20 text-center text-sm text-ivory/75">
              {photo.alt} · {active + 1} / {gallery.length}
            </p>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close photo viewer" className="absolute top-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20">
              <X className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute top-1/2 left-3 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 md:left-6">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute top-1/2 right-3 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 md:right-6">
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
