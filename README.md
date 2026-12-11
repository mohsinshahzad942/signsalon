# Sign Ladies Salon · website

A premium one-page website for **Sign Ladies Salon (صالون ساين للسيدات)**, Khalifa City A, Abu Dhabi.
Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Three.js / React Three Fiber · Lucide.

## Run it

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out (any static host)
```

## Live site and deployment

Live: **https://mohsinshahzad942.github.io/signsalon/**

Every push to `main` rebuilds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).
Settings that change the live site are GitHub repository variables
(Settings → Secrets and variables → Actions → Variables), not code:

| Variable | Example | Effect |
|---|---|---|
| `WHATSAPP_NUMBER` | `9715XXXXXXXX` | Book buttons open WhatsApp instead of calling |
| `GA_ID` | `G-XXXXXXXXXX` | Turns on Google Analytics 4 |
| `SITE_URL` + `BASE_PATH` | `https://signladiessalon.ae` + empty | When you move to a custom domain |

After changing a variable, re-run the workflow (Actions → Deploy to GitHub Pages → Run workflow).

## Where to change things

Everything the site says lives in **`data/business.ts`**: name, address, phone, WhatsApp, hours, Google
rating, services, reviews, gallery photos, brand colours and social links. Each field is marked
`[VERIFIED]` (taken from the public Google Business Profile on 11 Dec 2026) or `[OWNER]` (needs you).

| Setting | Where | Notes |
|---|---|---|
| Live domain | `NEXT_PUBLIC_SITE_URL` (`SITE_URL` variable on GitHub) | Used for canonical URL, Open Graph, sitemap, robots and structured data. |
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, e.g. `9715XXXXXXXX`. While empty, every Book button and the floating button call 02 667 9228. When set, they open WhatsApp with the prefilled, URL-encoded booking message. |
| Google Analytics 4 | `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX`. Off while empty. |
| Logo file | `business.logo.file` | Until set, the site uses a vector redraw of the storefront emblem. |
| Social links | `business.social` | Only links you fill in are shown. |
| Prices | `services[].priceFrom` | Hidden until filled in. |

## Conversion tracking

Sent to GA4 when `NEXT_PUBLIC_GA_ID` is set (`lib/analytics.ts`):
`whatsapp_click`, `phone_click`, `directions_click`, `booking_click` (with `channel` and `service`), `reviews_click`.
Each event carries a `location` such as `hero`, `nav`, `service:lashes`, `floating`, `contact`.
Mark `booking_click`, `whatsapp_click` and `phone_click` as key events in GA4.

## Photos

All photos are the salon's own uploads on Google Maps ("By owner"). The files in `public/images/salon/`
are web-sized copies. To swap in the full-resolution originals, run on a normal connection:

```bash
npm run photos:originals
```

then update the `width`/`height` the script prints in `data/business.ts`. To add new photos, drop
WebP/JPG files in `public/images/salon/`, add them to `photos` and `gallery` in `data/business.ts`.

## SEO included

Unique title and description, single H1, semantic sections with H2/H3, `BeautySalon` JSON-LD
(address, geo, hours, services, map), Open Graph and Twitter images built from the storefront sign,
canonical URL, `sitemap.xml`, `robots.txt`, geo meta tags, descriptive alt text, AVIF/WebP images,
lazy loading, and self-hosted fonts.

## 3D, motion and accessibility

- Hero: a WebGL champagne-gold ring (echoing the salon's emblem) with floating pearls, behind a CSS-3D
  stack of real salon photos that tilts with the cursor. Loads after first paint, pauses off-screen.
- Skipped automatically for reduced-motion users, data-saver, low-memory devices and browsers without
  WebGL; a static CSS ring takes its place.
- Services: 3D tilt cards. Gallery: masonry with full-screen viewer (keyboard: ← → Esc).
- Skip link, visible focus rings, 44 px+ tap targets, `prefers-reduced-motion` respected.
