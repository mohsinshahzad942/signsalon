import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { Emblem } from "@/components/ui/Logo";
import { services, type Service } from "@/data/business";
import { bookingAction, serviceEnquiry } from "@/lib/links";

/** Bento placement on large screens, keyed by slug. Unknown slugs flow naturally. */
const placement: Record<string, string> = {
  nails: "lg:col-start-1 lg:row-start-1 lg:row-span-2",
  makeup: "lg:col-start-2 lg:row-start-1",
  "hair-styling": "lg:col-start-3 lg:row-start-1",
  "hair-colour": "lg:col-start-2 lg:row-start-2",
  lashes: "lg:col-start-3 lg:row-start-2 lg:row-span-2",
  facials: "lg:col-start-1 lg:row-start-3",
  massage: "lg:col-start-2 lg:row-start-3",
};

const tones = ["bg-midnight text-ivory", "bg-sand text-midnight", "bg-porcelain text-midnight", "bg-[#f3e3e6] text-midnight"];

function Enquire({ s, light }: { s: Service; light: boolean }) {
  const action = bookingAction(serviceEnquiry(s.name));
  return (
    <TrackedLink
      href={action.href}
      external={action.external}
      event={action.channel === "whatsapp" ? "whatsapp_click" : "phone_click"}
      also={{ event: "booking_click", params: { service: s.slug, channel: action.channel } }}
      location={`service:${s.slug}`}
      className={`group/cta mt-auto inline-flex items-center gap-2 self-start border-b pb-1 text-[0.76rem] font-semibold tracking-[0.16em] uppercase transition-colors ${
        light ? "border-ivory/40 text-ivory hover:border-champagne hover:text-champagne" : "border-midnight/30 text-midnight hover:border-rose hover:text-rose"
      }`}
      aria-label={`Book ${s.name}`}
    >
      Enquire &amp; book
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
    </TrackedLink>
  );
}

function ServiceCard({ s, index }: { s: Service; index: number }) {
  if (s.photo) {
    return (
      <TiltCard className="group h-full min-h-[460px] overflow-hidden rounded-[28px] bg-midnight">
        <Image
          src={s.photo.src}
          alt={s.photo.alt}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/55 to-midnight/0" />
        <div className="relative flex flex-1 flex-col justify-end p-7 pt-40 text-ivory [transform:translateZ(40px)] md:p-8 md:pt-48">
          <div className="mt-auto">
            <span className="display text-xl text-champagne italic">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="display mt-2 text-[2.2rem] leading-none">{s.name}</h3>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-ivory/85">{s.description}</p>
          <ul className="mt-5 mb-7 flex flex-wrap gap-2">
            {s.includes.map((i) => (
              <li key={i} className="rounded-full border border-ivory/25 px-3 py-1 text-[0.72rem] tracking-wide text-ivory/90">
                {i}
              </li>
            ))}
          </ul>
          {s.priceFrom && <p className="mb-5 text-sm text-champagne">From {s.priceFrom}</p>}
          <Enquire s={s} light />
          </div>
        </div>
      </TiltCard>
    );
  }
  const tone = tones[index % tones.length];
  const light = tone.includes("text-ivory");
  return (
    <TiltCard className={`group h-full min-h-[300px] overflow-hidden rounded-[28px] ${tone} ${light ? "" : "border border-midnight/8"}`}>
      <Emblem
        size={220}
        ring={light ? "rgba(198,164,106,.18)" : "rgba(20,28,58,.06)"}
        letter={light ? "rgba(198,164,106,.18)" : "rgba(20,28,58,.06)"}
        className="absolute -right-12 -bottom-14 transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:rotate-12"
      />
      <div className="relative flex flex-1 flex-col p-7 [transform:translateZ(30px)] md:p-8">
        <span className={`display text-xl italic ${light ? "text-champagne" : "text-champagne-deep"}`}>{String(index + 1).padStart(2, "0")}</span>
        <h3 className="display mt-2 text-[2rem] leading-none">{s.name}</h3>
        <p className={`mt-4 text-[0.95rem] leading-relaxed ${light ? "text-ivory/80" : "text-muted"}`}>{s.description}</p>
        <ul className="mt-5 mb-7 flex flex-wrap gap-2">
          {s.includes.map((i) => (
            <li key={i} className={`rounded-full border px-3 py-1 text-[0.72rem] tracking-wide ${light ? "border-ivory/20 text-ivory/85" : "border-midnight/12 text-midnight/75"}`}>
              {i}
            </li>
          ))}
        </ul>
        {s.priceFrom && <p className="mb-5 text-sm text-champagne-deep">From {s.priceFrom}</p>}
        <Enquire s={s} light={light} />
      </div>
    </TiltCard>
  );
}

export function Services() {
  return (
    <section id="services" className="relative bg-gradient-to-b from-ivory via-[#f6efe4] to-ivory py-24 md:py-32" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h2 id="services-title" className="display mt-5 text-[clamp(2.6rem,5.4vw,4.8rem)] text-midnight">
              Beauty services in <em className="text-rose">Khalifa City</em>, Abu Dhabi
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              Hair, makeup, nails, lashes, facials and massage under one roof. Tap any service to send us a booking enquiry; we will reply with
              available timings.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid auto-rows-[minmax(300px,auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08} className={`h-full ${placement[s.slug] ?? ""} ${s.photo ? "sm:row-span-2" : ""}`}>
              <ServiceCard s={s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
