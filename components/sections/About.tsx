import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Icons";
import { business, photos, services } from "@/data/business";
import { CalendarCheck, CreditCard, HeartHandshake, Wifi } from "lucide-react";

const amenityIcons = [CalendarCheck, CreditCard, Wifi, HeartHandshake];

export function About() {
  const serviceList = services.map((s) => s.name.toLowerCase());
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
        {/* Layered photographs with depth */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-[560px] [perspective:1200px]">
            <figure className="overflow-hidden rounded-[28px] shadow-[0_50px_90px_-40px_rgba(20,28,58,.55)] [transform:rotateY(8deg)]">
              <Image
                src={photos.makeup.src}
                alt={photos.makeup.alt}
                width={photos.makeup.width}
                height={photos.makeup.height}
                sizes="(min-width:1024px) 560px, 92vw"
                className="aspect-[4/5] h-auto w-full object-cover object-center"
              />
            </figure>
            <figure className="absolute -right-3 -bottom-16 w-[42%] overflow-hidden rounded-[22px] border-[6px] border-ivory shadow-[0_40px_70px_-30px_rgba(20,28,58,.6)] md:-right-10">
              <Image src={photos.nailArt.src} alt={photos.nailArt.alt} width={photos.nailArt.width} height={photos.nailArt.height} sizes="240px" className="h-auto w-full" />
            </figure>
            <div className="absolute -top-8 -left-4 rounded-2xl bg-porcelain/90 px-5 py-4 shadow-[0_24px_60px_-28px_rgba(20,28,58,.5)] backdrop-blur md:-left-10">
              <p className="display text-4xl text-midnight">{business.google.rating.toFixed(1)}</p>
              <Stars value={business.google.rating} className="h-3.5 w-3.5" />
              <p className="mt-1 text-[0.7rem] tracking-[0.14em] text-muted uppercase">{business.google.reviewCount} Google reviews</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">About the salon</p>
            <h2 id="about-title" className="display mt-5 text-[clamp(2.5rem,5vw,4.4rem)] text-midnight">
              A ladies salon in the heart of <em className="text-rose">Khalifa City A</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              {business.name} (<bdi lang="ar">{business.nameArabic}</bdi>) is a women-owned beauty salon on{" "}
              {business.address.street}, {business.address.area}, Abu Dhabi. Guests visit for{" "}
              {serviceList.slice(0, -1).join(", ")} and {serviceList.at(-1)}.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              More than {Math.floor(business.google.reviewCount / 50) * 50} clients have shared their experience on Google, and many name the
              stylists, makeup artists and therapists who looked after them. We are open every day from 10 AM to 10 PM; booking ahead is recommended.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {business.amenities.map((a, i) => {
                const Icon = amenityIcons[i % amenityIcons.length];
                return (
                  <li key={a} className="flex items-center gap-3 rounded-2xl border border-midnight/8 bg-porcelain/70 px-4 py-3.5 text-[0.92rem] text-midnight">
                    <Icon className="h-5 w-5 shrink-0 text-champagne-deep" strokeWidth={1.6} />
                    {a}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
