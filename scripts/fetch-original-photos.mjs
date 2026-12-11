// Replaces the web-sized photo captures in /public/images/salon with the
// full-resolution originals the salon uploaded to its Google Business Profile.
// Run on a normal internet connection:  npm run photos:originals
import { writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import sharp from "sharp";

const src = readFileSync(new URL("../data/business.ts", import.meta.url), "utf8");
const G = "https://lh3.googleusercontent.com/gps-cs-s/";
const re = /src: "(\/images\/salon\/[^"]+)"[\s\S]*?googleOriginal: G \+ "([^"]+)"/g;
let m, n = 0;
while ((m = re.exec(src))) {
  const [, local, id] = m;
  const res = await fetch(`${G}${id}=s2400-k-no`);
  if (!res.ok) { console.warn("skip", local, res.status); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  const img = sharp(buf).rotate().resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true });
  const out = await img.webp({ quality: 84 }).toBuffer();
  const meta = await sharp(out).metadata();
  await writeFile(new URL(`../public${local}`, import.meta.url), out);
  console.log(`✓ ${local}  ${meta.width}×${meta.height}  → update width/height in data/business.ts`);
  n++;
}
console.log(`Done: ${n} photos.`);
