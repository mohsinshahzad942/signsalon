/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SIGN LADIES SALON · CENTRAL BUSINESS CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every fact the website shows lives in this one file. Edit it here and the
 *  whole site (sections, footer, SEO tags, structured data, WhatsApp links)
 *  updates automatically.
 *
 *  Verification legend used in the comments below:
 *    [VERIFIED]  Read from the public Google Business Profile on 11 Dec 2026.
 *    [OWNER]     Not public. Please confirm or supply. Left empty, the site
 *                hides or falls back gracefully; nothing is invented.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Original file on Google Maps, uploaded by the business. Used by `npm run photos:originals`. */
  googleOriginal?: string;
};

export type Service = {
  slug: string;
  name: string;
  description: string;
  /** Short list of what clients book under this heading. Only items mentioned in public reviews. */
  includes: string[];
  photo?: Photo;
  /** [OWNER] Leave undefined until a price list is confirmed. Never shown when empty. */
  priceFrom?: string;
};

export type Review = {
  author: string; // shown as given name + initial
  rating: 1 | 2 | 3 | 4 | 5;
  when: string; // relative, as shown on Google at capture time
  text: string; // verbatim
};

const G = "https://lh3.googleusercontent.com/gps-cs-s/";

/* ── Photos ──────────────────────────────────────────────────────────────────
 * [VERIFIED] All photos below were uploaded to Google Maps "By owner".
 * The local copies are web-sized captures. Run `npm run photos:originals` on a
 * normal internet connection to replace them with the full-resolution files.
 */
export const photos = {
  nailsBurgundy: {
    src: "/images/salon/nails-burgundy-glitter.webp",
    alt: "Burgundy glitter almond nails finished at Sign Ladies Salon, Khalifa City A",
    width: 405,
    height: 731,
    googleOriginal: G + "ANWiy9SdKQ3J710zVuBYgHH0VCL9KT8LjvVHDiMs-jRT5fNpPfVzkrQMU7JAVB8jCdxIxm1HFjH9zOfBI54bRH-y0OwHxDjnHMCXFR5SajAz7CXS21yeJLuifSLbqg_5ZIareJuqo4i1",
  },
  nailsGraphic: {
    src: "/images/salon/nails-graphic-art.webp",
    alt: "Lilac and black graphic nail art by Sign Ladies Salon",
    width: 405,
    height: 731,
    googleOriginal: G + "ANWiy9TWRJRV0ZKUhNNBAusw01vYbyYIg9_p9UT8DFus49N1TnxVPLYr4HIyztFX3UaCQ3YpUIQRVng2jmPpX4CoZNuQx5sbA5RghVGiHtj4_-vo9Rkb0gbIS2Px2cSjRxteFYhLFwrm",
  },
  nailsNavy: {
    src: "/images/salon/nails-navy-evil-eye.webp",
    alt: "Navy gel nails with evil-eye and hamsa accent nails at Sign Ladies Salon",
    width: 673,
    height: 731,
    googleOriginal: G + "ANWiy9RBmDLRAXU8Uadfo1rvb2wehWJAc3X9SRP-Y63wKOkGXtK0T0TfR1JQwqf4bskevsO9PvYK5mLFRkjooqFdATJenNJRd01NP_6tQmoJpJUZPJLWXfxWcXBJ41j31IbF7Vj2QNCF",
  },
  lounge: {
    src: "/images/salon/salon-pedicure-lounge.webp",
    alt: "Pedicure lounge with blush velvet chairs inside Sign Ladies Salon, Khalifa City A",
    width: 410,
    height: 731,
    googleOriginal: G + "ANWiy9R5Rc6wrlQvqMTrU3Do9MF_Dz6wccmx_nNnjpJ2vUopKnC1nAvljKt6IhAaJs1fM5TBebjKZ1cc1Z6RfOUwpY7oVk3asZrADdig0x12gQFt6Bh7puBFw_caPKHOCuoT3h7RrEaG",
  },
  lashes1: {
    src: "/images/salon/lashes-before-after-1.webp",
    alt: "Eyelash extension before and after, natural volume set, Sign Ladies Salon",
    width: 747,
    height: 731,
    googleOriginal: G + "ANWiy9T-rW0Y3LyWAj1kzCs3JVN7eL1w00E8yRsOfSScKWDNrE5ulV11z_PUd3PaWzCJ49XiLa-BNSPFwuhqc9oMUF1ebVCmwLDEXuLSNmNk8aFWAy9bSzO2LSXDSxIpY7IifetTRXGMoA",
  },
  lashes2: {
    src: "/images/salon/lashes-before-after-2.webp",
    alt: "Eyelash extension before and after, fuller wispy set, Sign Ladies Salon",
    width: 745,
    height: 731,
    googleOriginal: G + "ANWiy9R0OyNnPxnhc-C4EKpsK41bd-OFhisN-MTDHWL8dm1yPnpigs3kLQHZ7ytTJlNuakKBccavffTSBWzFx_Keo6jI-eWrq7Ed1G_iVvfPtvkYIGeGoTmez5FMOxao-aBYHY2UodWiOw",
  },
  exterior: {
    src: "/images/salon/salon-exterior.webp",
    alt: "Sign Beauty Salon storefront sign above As Sunna Street, Khalifa City A, Abu Dhabi",
    width: 882,
    height: 664,
    googleOriginal: G + "ANWiy9RlLa4Gh02PdaIgOMVtUnjfqHAkrZeKwGqMmO61hu9utcb6gb_ts-HR6frk4U33O7VPyvv5xiCCCpk7oqp2X5zaJZwNmev3p8Q7HM90vJ8Q8UTN8DAeND74hzt-q-Fcullf_DK5",
  },
} satisfies Record<string, Photo>;

export const business = {
  /* ── Identity ─────────────────────────────────────────────────────────── */
  name: "Sign Ladies Salon", // [VERIFIED] Google listing name
  nameArabic: "صالون ساين للسيدات", // [VERIFIED] Google listing + storefront
  signageName: "Sign Beauty Salon", // [VERIFIED] wording on the storefront sign
  category: "Beauty salon", // [VERIFIED]
  womenOwned: true, // [VERIFIED] "Identifies as women-owned"

  /**
   * Logo. [OWNER] The original logo file was not available publicly.
   * The site uses a faithful vector redraw of the storefront emblem
   * (rose ring + script S on midnight navy). Drop the original SVG/PNG in
   * /public/brand/ and set `logo.file` to use it instead.
   */
  logo: {
    file: "" as string, // e.g. "/brand/sign-logo.svg"
  },

  /** Brand colours sampled from the storefront sign, plus the luxury neutrals. */
  colors: {
    midnight: "#141C3A", // [VERIFIED] sign background navy
    rose: "#B0365C", // [VERIFIED] emblem ring + S
    champagne: "#C6A46A",
    ivory: "#FAF6EF",
    sand: "#EFE6D8",
  },

  /* ── Location & contact ───────────────────────────────────────────────── */
  address: {
    unit: "Floor M, M01", // [VERIFIED]
    street: "As Sunna Street", // [VERIFIED] "As Sunnaʹ St"
    area: "Khalifa City A, Sector 33", // [VERIFIED] "Khalifa City - Sector 33"
    city: "Abu Dhabi",
    country: "United Arab Emirates",
    countryCode: "AE",
    plusCode: "9HW5+V5 Abu Dhabi", // [VERIFIED]
    landmark: "Mezzanine floor, above the Professor store", // [VERIFIED] visible on the owner's storefront photo
  },
  geo: { lat: 24.3971825, lng: 54.5579222 }, // [VERIFIED] from the Maps listing URL

  phone: {
    display: "02 667 9228", // [VERIFIED]
    e164: "+97126679228",
  },

  /**
   * WhatsApp. [OWNER] 02 667 9228 is an Abu Dhabi landline and could not be
   * confirmed as WhatsApp-enabled. Enter the salon's WhatsApp number in
   * international format without "+" or spaces, e.g. "9715XXXXXXXX".
   * While empty, every "Book" button opens a phone call instead, so no button
   * is ever dead.
   */
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    message:
      "Hello Sign Ladies Salon, I would like to enquire about booking an appointment. Please share your available timings and services.",
  },

  email: "", // [OWNER] optional

  /* ── Hours ── [VERIFIED] Google listing: every day 10 AM to 10 PM ─────── */
  hours: [
    { day: "Monday", schema: "Mo", open: "10:00", close: "22:00" },
    { day: "Tuesday", schema: "Tu", open: "10:00", close: "22:00" },
    { day: "Wednesday", schema: "We", open: "10:00", close: "22:00" },
    { day: "Thursday", schema: "Th", open: "10:00", close: "22:00" },
    { day: "Friday", schema: "Fr", open: "10:00", close: "22:00" },
    { day: "Saturday", schema: "Sa", open: "10:00", close: "22:00" },
    { day: "Sunday", schema: "Su", open: "10:00", close: "22:00" },
  ],

  /* ── Google ───────────────────────────────────────────────────────────── */
  google: {
    mapsUrl: "https://maps.app.goo.gl/mhRUyBHEfbbXu42Q6",
    placeCid: "0x3e5e47a40d5fdceb:0xaca51aefa0e30ff7",
    /** Opens the Google listing; the Reviews tab is one tap away. */
    reviewsUrl: "https://maps.app.goo.gl/mhRUyBHEfbbXu42Q6",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=24.3971825,54.5579222&travelmode=driving",
    embedUrl:
      "https://maps.google.com/maps?q=Sign%20Ladies%20Salon%2C%20Khalifa%20City%2C%20Abu%20Dhabi&ll=24.3971825,54.5579222&z=16&output=embed",
    rating: 4.1, // [VERIFIED] 11 Dec 2026
    reviewCount: 456, // [VERIFIED] 11 Dec 2026
  },

  /** Facts from the Google "About" tab. [VERIFIED] */
  amenities: [
    "Appointments recommended",
    "Credit, debit & NFC mobile payments",
    "Free Wi-Fi",
    "Women-owned",
  ],

  /** [OWNER] No verified social profiles were found. Add full URLs to show them. */
  social: {
    instagram: "",
    tiktok: "",
    facebook: "",
    snapchat: "",
  },
} as const;

/* ── Services ─────────────────────────────────────────────────────────────
 * The Google listing has no published service menu. Every service below is
 * one that clients describe receiving at this salon in their public Google
 * reviews (Google groups them as Makeup ×71, Hair dye ×28, Nail work ×12).
 * [OWNER] Please confirm, rename or extend. Prices are intentionally empty.
 */
export const services: Service[] = [
  {
    slug: "nails",
    name: "Manicure, Pedicure & Nail Art",
    description:
      "Classic and luxury manicures and pedicures with long-wear gel polish, plus hand-painted nail art.",
    includes: ["Gel manicure", "Luxury pedicure", "Nail art"],
    photo: photos.nailsBurgundy,
  },
  {
    slug: "makeup",
    name: "Makeup",
    description:
      "Occasion and event makeup, from a soft natural glow to a full evening look. Makeup is the most-mentioned service in the salon's Google reviews.",
    includes: ["Occasion makeup", "Soft glam", "Evening looks"],
  },
  {
    slug: "hair-styling",
    name: "Hair Styling & Blow-Dry",
    description:
      "Blow-dries, brushing and styled hair for every occasion, from smooth volume to sculpted waves and ponytails.",
    includes: ["Blow-dry & brushing", "Occasion hairstyles", "Waves & updos"],
  },
  {
    slug: "hair-colour",
    name: "Hair Colour & Highlights",
    description:
      "Colour, full highlights and colour correction, with care for hair that needs a little extra attention.",
    includes: ["Full colour", "Highlights", "Haircuts"],
  },
  {
    slug: "lashes",
    name: "Eyelash Extensions",
    description:
      "Lash extensions designed around your eye shape, from a natural lift to a fuller, wispy set.",
    includes: ["Natural sets", "Volume sets", "Lash refills"],
    photo: photos.lashes1,
  },
  {
    slug: "facials",
    name: "Facials",
    description: "Relaxing facial treatments and skin cleansing to leave skin fresh and calm.",
    includes: ["Facial treatments", "Skin cleansing"],
  },
  {
    slug: "massage",
    name: "Massage",
    description: "Full-body relaxation massage in a calm, women-only space.",
    includes: ["Full-body massage", "Relaxation massage"],
  },
];

/* ── Reviews ──────────────────────────────────────────────────────────────
 * [VERIFIED] Verbatim 5-star Google reviews, captured 11 Dec 2026, shown with
 * given name + initial. Emoji removed only. The section also displays the
 * overall rating (4.1 from 456 reviews) and links to every review on Google.
 */
export const reviews: Review[] = [
  {
    author: "Sara A.",
    rating: 5,
    when: "a month ago",
    text: "Loved my hair and makeup by Dina and Maysaa! Both were so sweet, professional, and talented. Everything turned out perfect! Highly recommend!",
  },
  {
    author: "Rash N.",
    rating: 5,
    when: "a year ago",
    text: "I had a great experience at the salon! I did a blow-dry The brushing left my hair smooth and voluminous, exactly how I wanted it, luxury manicure and pedicure with Gelish Professional polish. The service was excellent, and they use high-quality products. It’s been over 21 days and my nails still look perfect — no chips at all. Highly recommend for both quality and professionalism.",
  },
  {
    author: "Muna A.",
    rating: 5,
    when: "2 months ago",
    text: "I had such a lovely and relaxing facial experience! Mari was amazing, very professional, and really knows what she’s doing. Definitely one of the best experiences I’ve had . I truly recommend it",
  },
  {
    author: "Shayma S.",
    rating: 5,
    when: "5 months ago",
    text: "Youmna was amazing! She understood exactly the look I wanted. My hair stayed beautiful all day, and I received so many compliments. She’s professional, and such a lovely person. Highly recommended!",
  },
  {
    author: "Amira J.",
    rating: 5,
    when: "11 months ago",
    text: "Wafaa took incredible care of my damaged hair and made it look healthy again. The color turned out absolutely stunning, and her professionalism made the whole experience even better.",
  },
  {
    author: "La K.",
    rating: 5,
    when: "2 months ago",
    text: "I did my hairstyle with Hasna, she’s very talented and fast, and makeup with maisaa, I will comeback for the service for sure it’s amazing",
  },
];

/** Gallery order (masonry). Owner-uploaded photos only. */
export const gallery: Photo[] = [
  photos.lashes1,
  photos.nailsBurgundy,
  photos.lounge,
  photos.nailsNavy,
  photos.exterior,
  photos.nailsGraphic,
  photos.lashes2,
];

/** Site-level settings (env-driven so nothing fake is hard-coded). */
export const site = {
  /** [OWNER] Set NEXT_PUBLIC_SITE_URL to the live domain before launch. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** [OWNER] GA4 measurement ID, e.g. G-XXXXXXXXXX. Analytics stays off while empty. */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  title: "Sign Ladies Salon | Ladies Beauty Salon in Khalifa City A, Abu Dhabi",
  description:
    "Discover Sign Ladies Salon in Khalifa City A, Abu Dhabi. Explore our beauty services, view our gallery and book your appointment.",
  locale: "en_AE",
};
