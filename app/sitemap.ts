import type { MetadataRoute } from "next";
import { site, work } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  const pages = ["", "/work", "/services", "/about", "/manifesto", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified })),
    ...work.map((w) => ({ url: `${site.url}/work/${w.slug}`, lastModified, images: [`${site.url}/media/og/${w.slug}.jpg`] })),
  ];
}
