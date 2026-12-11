import { services } from "@/data/business";
import { Emblem } from "@/components/ui/Logo";

/** Slow ribbon of the services clients book, a quiet transition out of the hero. */
export function Marquee() {
  const items = [...services, ...services];
  return (
    <div className="relative overflow-hidden border-y border-midnight/10 bg-midnight py-5 text-ivory" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="display text-3xl italic md:text-4xl">{s.name}</span>
            <Emblem size={22} ring="#C6A46A" letter="#C6A46A" />
          </span>
        ))}
      </div>
    </div>
  );
}
