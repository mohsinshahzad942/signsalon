import { business } from "@/data/business";

type Props = { tone?: "dark" | "light"; className?: string; compact?: boolean };

/** Vector redraw of the storefront emblem: rose ring + script S. */
export function Emblem({ size = 40, ring = "#B0365C", letter = "#B0365C", className = "" }: { size?: number; ring?: string; letter?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="28.5" fill="none" stroke={ring} strokeWidth="3.2" />
      <text
        x="33"
        y="45"
        textAnchor="middle"
        fontFamily="var(--font-pinyon), cursive"
        fontSize="38"
        fill={letter}
      >
        S
      </text>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "", compact = false }: Props) {
  const ink = tone === "dark" ? "text-midnight" : "text-ivory";
  if (business.logo.file) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + business.logo.file} alt={business.name} className={`h-11 w-auto ${className}`} />;
  }
  return (
    <span className={`inline-flex items-center gap-3 ${ink} ${className}`}>
      <Emblem size={compact ? 34 : 40} ring={tone === "dark" ? "#B0365C" : "#D9A0B4"} letter={tone === "dark" ? "#B0365C" : "#F2D6DF"} />
      <span className="flex flex-col leading-none">
        <span className="font-script text-[1.9rem] leading-[0.9]">Sign</span>
        <span className="mt-1.5 text-[0.56rem] font-semibold tracking-[0.42em] uppercase opacity-80">Ladies Salon</span>
      </span>
      <span className="sr-only">{business.name}</span>
    </span>
  );
}
