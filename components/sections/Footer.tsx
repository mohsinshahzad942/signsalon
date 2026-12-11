import { Logo } from "@/components/ui/Logo";
import { BookButton } from "@/components/ui/BookButton";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { business, services } from "@/data/business";
import { telUrl } from "@/lib/links";

const socialLabels: Record<string, string> = { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", snapchat: "Snapchat" };

export function Footer() {
  const socials = Object.entries(business.social).filter(([, url]) => !!url);
  const year = 2026;
  return (
    <footer className="relative bg-[#0e1430] pt-20 pb-28 text-ivory/80 md:pb-12">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-ivory/10 pb-14 md:flex-row md:items-end">
          <p className="display max-w-2xl text-[clamp(2.2rem,4.6vw,3.8rem)] text-ivory">
            Ready for your <em className="text-champagne">signature</em> look?
          </p>
          <BookButton location="footer" variant="light" />
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              Ladies beauty salon in Khalifa City A, Abu Dhabi. Hair, makeup, nails, lashes, facials and massage.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow !text-champagne">Explore</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {["About", "Services", "Gallery", "Reviews", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:text-champagne">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow !text-champagne">Services</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href="#services" className="hover:text-champagne">{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-champagne">Contact</p>
            <address className="mt-5 space-y-2.5 text-sm not-italic">
              <p>
                {business.address.unit}, {business.address.street}
                <br />
                {business.address.area}, {business.address.city}, UAE
              </p>
              <p>
                <TrackedLink href={telUrl} event="phone_click" location="footer" className="hover:text-champagne">{business.phone.display}</TrackedLink>
              </p>
              <p>Open daily, 10 AM to 10 PM</p>
              <p>
                <TrackedLink href={business.google.mapsUrl} external event="directions_click" location="footer" className="underline decoration-ivory/30 underline-offset-4 hover:text-champagne">
                  Google Maps
                </TrackedLink>
                {socials.map(([k, url]) => (
                  <span key={k}>
                    {" · "}
                    <a href={url} target="_blank" rel="noopener noreferrer" className="underline decoration-ivory/30 underline-offset-4 hover:text-champagne">{socialLabels[k] ?? k}</a>
                  </span>
                ))}
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/45 md:flex-row">
          <p>© {year} {business.name} · <bdi lang="ar">{business.nameArabic}</bdi>. All rights reserved.</p>
          <p>Khalifa City A, Abu Dhabi, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
