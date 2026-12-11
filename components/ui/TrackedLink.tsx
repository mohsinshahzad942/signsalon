"use client";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { track, type ConversionEvent } from "@/lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: ConversionEvent;
  location: string;
  external?: boolean;
  /** Extra event fired alongside the main one (serialisable, so server components can pass it). */
  also?: { event: ConversionEvent; params?: Record<string, string> };
  children: ReactNode;
};

/** Anchor that records a conversion event before navigating. */
export function TrackedLink({ event, location, external, also, children, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        track(event, { location });
        if (also) track(also.event, { location, ...also.params });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
