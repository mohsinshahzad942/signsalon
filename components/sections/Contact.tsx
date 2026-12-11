import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/ui/BookButton";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { OpenStatus } from "@/components/ui/OpenStatus";
import Image from "next/image";
import { business, photos } from "@/data/business";
import { telUrl } from "@/lib/links";

const fmt = (t: string) => {
  const h = +t.slice(0, 2);
  return `${h % 12 || 12}${t.slice(3) === "00" ? "" : ":" + t.slice(3)} ${h < 12 ? "AM" : "PM"}`;
};

export function Contact() {
  const a = business.address;
  const sameEveryDay = business.hours.every((d) => d.open === business.hours[0].open && d.close === business.hours[0].close);
  return (
    <section id="contact" className="relative overflow-hidden bg-midnight py-24 text-ivory md:py-36" aria-labelledby="contact-title">
      <div aria-hidden className="pointer-events-none absolute -top-1/3 -right-1/4 h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(198,164,106,.16),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow !text-champagne">Visit &amp; book</p>
            <h2 id="contact-title" className="display mt-5 text-[clamp(2.6rem,5vw,4.6rem)]">
              Find us in <em className="text-champagne">Khalifa City A</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <address className="mt-10 not-italic">
              <p className="display text-3xl">{business.name}</p>
              <p className="mt-1 text-ivory/60" lang="ar" dir="rtl" style={{ textAlign: "left" }}>{business.nameArabic}</p>
              <ul className="mt-8 space-y-5 text-[1.02rem]">
                <li className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.6} />
                  <span>
                    {a.unit}, {a.street}
                    <br />
                    {a.area}, {a.city}, UAE
                    <span className="mt-1 block text-sm text-ivory/55">{a.landmark} · {a.plusCode}</span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.6} />
                  <TrackedLink href={telUrl} event="phone_click" location="contact" className="underline decoration-ivory/30 underline-offset-4 hover:decoration-champagne">
                    {business.phone.display}
                  </TrackedLink>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-champagne" strokeWidth={1.6} />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span>{sameEveryDay ? `Open every day, ${fmt(business.hours[0].open)} to ${fmt(business.hours[0].close)}` : "Opening hours"}</span>
                      <OpenStatus />
                    </div>
                    {!sameEveryDay && (
                      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm text-ivory/75">
                        {business.hours.map((d) => (
                          <div key={d.day} className="contents">
                            <dt>{d.day}</dt>
                            <dd>{fmt(d.open)} – {fmt(d.close)}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </li>
              </ul>
            </address>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookButton location="contact" variant="light" />
            <TrackedLink href={business.google.directionsUrl} external event="directions_click" location="contact" className="btn border border-ivory/25 text-ivory hover:border-champagne hover:text-champagne">
              <Navigation className="h-4 w-4" strokeWidth={1.8} /> Get directions
            </TrackedLink>
            <TrackedLink href={telUrl} event="phone_click" location="contact:button" className="btn border border-ivory/25 text-ivory hover:border-champagne hover:text-champagne">
              <Phone className="h-4 w-4" strokeWidth={1.8} /> Call {business.phone.display}
            </TrackedLink>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div className="relative h-full min-h-[420px] overflow-hidden rounded-[30px] border border-ivory/10 bg-midnight-soft shadow-[0_60px_100px_-50px_rgba(0,0,0,.8)]">
            {/* Shown while the map loads, or if a browser blocks Google Maps embeds. */}
            <Image src={photos.exterior.src} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/20" />
            <iframe
              title={`Map showing ${business.name}, ${a.area}, Abu Dhabi`}
              src={business.google.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
              allowFullScreen
            />
          </div>
          <TrackedLink
            href={business.google.mapsUrl}
            external
            event="directions_click"
            location="contact:map-card"
            className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2.5 text-sm font-semibold text-midnight shadow-lg transition hover:bg-champagne"
          >
            <MapPin className="h-4 w-4" /> Open in Google Maps
          </TrackedLink>
        </Reveal>
      </div>
    </section>
  );
}
