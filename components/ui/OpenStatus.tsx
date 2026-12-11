"use client";
import { useEffect, useState } from "react";
import { business } from "@/data/business";

/** "Open now / Closed" computed in Abu Dhabi time (UTC+4), after hydration. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [state, setState] = useState<{ open: boolean; today: string } | null>(null);
  useEffect(() => {
    const update = () => {
      const now = new Date(Date.now() + 4 * 3600_000); // Gulf Standard Time, no DST
      const day = business.hours[(now.getUTCDay() + 6) % 7];
      const mins = now.getUTCHours() * 60 + now.getUTCMinutes();
      const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
      setState({ open: mins >= toMin(day.open) && mins < toMin(day.close), today: day.day });
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  if (!state) return null;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${state.open ? "bg-emerald-400/15 text-emerald-300" : "bg-ivory/10 text-ivory/70"} ${className}`}>
      <span className={`h-2 w-2 rounded-full ${state.open ? "bg-emerald-400" : "bg-ivory/50"}`} />
      {state.open ? "Open now" : "Closed now"}
    </span>
  );
}
