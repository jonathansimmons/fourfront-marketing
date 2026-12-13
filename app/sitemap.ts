import type { MetadataRoute } from "next";
import { site, work } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/manifesto", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...work.map((w) => ({ url: `${site.url}/work/${w.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
