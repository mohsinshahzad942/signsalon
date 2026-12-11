// Static-export image loader: serves files from /public as-is, under the deploy base path
// (e.g. /signsalon on GitHub Pages). Width is appended only to keep each srcset URL unique.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (/^https?:\/\//.test(src)) return src;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${src}?w=${width}`;
}
