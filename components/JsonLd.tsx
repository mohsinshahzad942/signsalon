import { business, photos, services, site } from "@/data/business";
import { whatsappUrl } from "@/lib/links";

/** LocalBusiness (BeautySalon) structured data, built only from verified config. */
export function JsonLd() {
  const sameAs = [business.google.mapsUrl, ...Object.values(business.social).filter(Boolean)];
  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${site.url}/#salon`,
    name: business.name,
    alternateName: [business.nameArabic, business.signageName],
    url: site.url,
    telephone: business.phone.e164,
    image: [photos.exterior, photos.lounge, photos.nailsBurgundy, photos.lashes1].map((p) => `${site.url}${p.src}`),
    logo: `${site.url}/icon.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.unit}, ${business.address.street}`,
      addressLocality: "Khalifa City A",
      addressRegion: business.address.city,
      addressCountry: business.address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    hasMap: business.google.mapsUrl,
    openingHoursSpecification: business.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    })),
    paymentAccepted: "Credit card, Debit card, NFC mobile payments",
    areaServed: ["Khalifa City", "Abu Dhabi"],
    knowsAbout: services.map((s) => s.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Beauty services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description },
      })),
    },
    amenityFeature: [{ "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true }],
    sameAs,
    ...(whatsappUrl() ? { contactPoint: { "@type": "ContactPoint", contactType: "reservations", url: whatsappUrl() } } : {}),
  };
  // Note: Google does not allow self-serving review/rating markup for LocalBusiness,
  // so aggregateRating is intentionally omitted here.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
