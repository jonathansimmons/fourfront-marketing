import type { Metadata } from "next";
import { site } from "./content";

export const orgId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;
export const founderId = `${site.url}/#founder`;

/** Metadata with canonical, Open Graph and Twitter tags that all agree on the page. */
export function pageMeta({
  title,
  description,
  path,
  image,
  absolute = false,
}: {
  absolute?: boolean;
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const full = absolute ? title : `${title} | Fourfront`;
  const img = image ?? { url: "/opengraph-image", alt: "Fourfront: take your story into uncharted territory." };
  const images = [{ url: img.url, width: 1200, height: 630, alt: img.alt }];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Fourfront", locale: "en_US", url: path, title: full, description, images },
    twitter: { card: "summary_large_image", site: "@fourfront_", title: full, description, images },
  };
}

type Crumb = { name: string; path: string };

/** WebPage (or subtype) node tied to the site graph, plus breadcrumbs. */
export function pageLd({
  type = "WebPage",
  path,
  name,
  description,
  crumbs = [],
  extra = [],
}: {
  type?: string;
  path: string;
  name: string;
  description: string;
  crumbs?: Crumb[];
  extra?: object[];
}) {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const graph: object[] = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": websiteId },
      about: { "@id": orgId },
      publisher: { "@id": orgId },
    },
    ...extra,
  ];
  if (crumbs.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${site.url}${c.path === "/" ? "" : c.path}`,
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
