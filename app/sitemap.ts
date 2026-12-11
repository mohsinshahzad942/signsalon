import type { MetadataRoute } from "next";
export const dynamic = "force-static";

import { site } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/images/salon/salon-exterior.webp`, `${site.url}/images/salon/salon-pedicure-lounge.webp`],
    },
  ];
}
