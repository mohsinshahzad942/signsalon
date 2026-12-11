// Static-export image loader.
// - Unsplash photos: ask the Unsplash CDN for exactly the width needed (up to 4K), in AVIF/WebP.
// - Local files: served from /public as-is, under the deploy base path (e.g. /signsalon on
//   GitHub Pages). Width is appended only to keep each srcset URL unique.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const sep = src.includes("?") ? "&" : "?";
    return `${src}${sep}w=${Math.min(width, 3840)}&q=${quality ?? 78}&auto=format`;
  }
  if (/^https?:\/\//.test(src)) return src;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${src}?w=${width}`;
}
