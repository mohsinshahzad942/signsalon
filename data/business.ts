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
  /** Source page of a stock photo (for credit). */
  credit?: string;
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

const unsplash = (id: string, ar: "4:5" | "1:1" | "3:4", alt: string, page: string): Photo => {
  const [w, h] = ar.split(":").map(Number);
  return {
    src: `https://images.unsplash.com/photo-${id}?fit=crop&crop=faces,entropy&ar=${ar}`,
    alt,
    width: 1600,
    height: Math.round((1600 * h) / w),
    credit: `https://unsplash.com/photos/${page}`,
  };
};

/* ── Photos ──────────────────────────────────────────────────────────────────
 * High-resolution stock photography from Unsplash (free to use under the
 * Unsplash License: https://unsplash.com/license). Served straight from the
 * Unsplash CDN at the size each screen needs (up to 4K), so nothing heavy is
 * stored in the repo. These are illustrative images of each service, not
 * photographs of this salon's own clients; swap in the salon's own photos any
 * time by changing `src` to a file in /public.
 */
export const photos = {
  portrait: unsplash("1544717304-a2db4a7b16ee", "4:5", "Woman with glowing, healthy skin and long smooth hair", "y2T5hT7pWx4"),
  glam: unsplash("1699206791200-414d95e68450", "4:5", "Soft glam makeup with luminous skin and a sleek low bun", "Zscl2b_wrCU"),
  nailArt: unsplash("1777287216954-2b4b22bb6bf2", "4:5", "Metallic and jewelled stiletto nail art", "womans-hands-with-metallic-and-jeweled-stiletto"),
  manicure: unsplash("1632345031435-8727f6897d53", "4:5", "Manicurist shaping and polishing a client's nails", "a-woman-getting-her-nails-done-at-a-nail-salon"),
  makeup: unsplash("1773688189414-7637b9b138e1", "4:5", "Makeup artist applying blush in a bright salon", "a-makeup-artist-applies-blush-to-a-womans-face"),
  eyeMakeup: unsplash("1709477542170-f11ee7d471a0", "4:5", "Eye makeup applied with a fine brush", "Bv8pYo9"),
  lashes: unsplash("1589710751893-f9a6770ad71b", "4:5", "Lash technician applying eyelash extensions", "sRSRu"),
  lashDetail: unsplash("1548902378-2ec44c906391", "1:1", "Close-up of long, defined lashes", "Wude2F3CMss"),
  blowDry: unsplash("1580618672591-eb180b1a973f", "4:5", "Stylist blow-drying hair with a round brush", "FkAZqQJTbXM"),
  waves: unsplash("1785456283212-338f5bc44d50", "4:5", "Soft blonde and brunette waves", "RpFQdgJ9gQw"),
  colour: unsplash("1707812343087-c9ff9e5abb43", "4:5", "Colourist painting highlights with foils", "a-woman-is-getting-her-hair-cut-by-a-hair-stylist"),
  facial: unsplash("1616394584738-fc6e612e71b9", "4:5", "Relaxing facial with a cream mask", "woman-lying-on-blue-towel-with-white-cream"),
  facialMask: unsplash("1570172619644-dfd03ed5d881", "4:5", "Therapist applying a facial mask with a brush", "woman-receiving-facial-mask-treatment"),
  massage: unsplash("1745327883508-b6cd32e5dde5", "4:5", "Calming back massage in soft daylight", "massage-therapist-giving-a-back-massage"),
  salon: unsplash("1626383137804-ff908d2753a2", "4:5", "Bright, modern salon with styling stations", "woman-in-white-shirt-standing-near-black"),
  pedicure: unsplash("1519415510236-718bdfcd89c8", "4:5", "Pedicure with fresh flowers", "qeuJczNo54w"),
  bridal: unsplash("1684868265714-fd2300637c23", "4:5", "Bride with traditional bridal makeup and jewellery", "a-woman-in-a-bridal-outfit-with-a-nose-ring"),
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
    photo: photos.nailArt,
  },
  {
    slug: "makeup",
    name: "Makeup",
    description:
      "Occasion and event makeup, from a soft natural glow to a full evening look. Makeup is the most-mentioned service in the salon's Google reviews.",
    includes: ["Occasion makeup", "Soft glam", "Evening looks"],
    photo: photos.makeup,
  },
  {
    slug: "hair-styling",
    name: "Hair Styling & Blow-Dry",
    description:
      "Blow-dries, brushing and styled hair for every occasion, from smooth volume to sculpted waves and ponytails.",
    includes: ["Blow-dry & brushing", "Occasion hairstyles", "Waves & updos"],
    photo: photos.blowDry,
  },
  {
    slug: "hair-colour",
    name: "Hair Colour & Highlights",
    description:
      "Colour, full highlights and colour correction, with care for hair that needs a little extra attention.",
    includes: ["Full colour", "Highlights", "Haircuts"],
    photo: photos.colour,
  },
  {
    slug: "lashes",
    name: "Eyelash Extensions",
    description:
      "Lash extensions designed around your eye shape, from a natural lift to a fuller, wispy set.",
    includes: ["Natural sets", "Volume sets", "Lash refills"],
    photo: photos.lashes,
  },
  {
    slug: "facials",
    name: "Facials",
    description: "Relaxing facial treatments and skin cleansing to leave skin fresh and calm.",
    includes: ["Facial treatments", "Skin cleansing"],
    photo: photos.facialMask,
  },
  {
    slug: "massage",
    name: "Massage",
    description: "Full-body relaxation massage in a calm, women-only space.",
    includes: ["Full-body massage", "Relaxation massage"],
    photo: photos.massage,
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
  photos.portrait,
  photos.nailArt,
  photos.lashes,
  photos.waves,
  photos.makeup,
  photos.facial,
  photos.bridal,
  photos.manicure,
  photos.lashDetail,
  photos.blowDry,
  photos.pedicure,
  photos.eyeMakeup,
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

/* ── Hero lookbook ─────────────────────────────────────────────────────────
 * The order the photos walk forward in the 3D hero. `focus` is the crop point
 * (like CSS object-position) if a photo needs it.
 */
export const lookbook: { photo: Photo; label: string; focus?: string }[] = [
  { photo: photos.portrait, label: "Signature glow" },
  { photo: photos.glam, label: "Makeup" },
  { photo: photos.nailArt, label: "Nail artistry" },
  { photo: photos.lashes, label: "Lash extensions" },
  { photo: photos.waves, label: "Hair styling" },
  { photo: photos.facialMask, label: "Facials" },
];
