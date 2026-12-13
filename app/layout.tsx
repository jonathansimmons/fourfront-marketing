import type { Metadata, Viewport } from "next";
import { Fraunces, Geist_Mono, Inter_Tight } from "next/font/google";
import { Footer } from "@/components/footer";
import { Cursor } from "@/components/fx/cursor";
import { SmoothScroll } from "@/components/fx/smooth-scroll";
import { PageTransitions } from "@/components/fx/transitions";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { RevealObserver } from "@/components/reveal-observer";
import { practices, site } from "@/lib/content";
import { founderId, orgId, websiteId } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], style: ["normal", "italic"], variable: "--font-fraunces" });
const inter = Inter_Tight({ subsets: ["latin"], variable: "--font-inter" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fourfront | Creative studio for film, motion & experiential design",
    template: "%s | Fourfront",
  },
  description: site.description,
  applicationName: "Fourfront",
  authors: [{ name: site.founder }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Fourfront", locale: "en_US" },
  twitter: { card: "summary_large_image", site: "@fourfront_" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b0f3a" };


const structured = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: "Fourfront",
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/media/brand/logo-512.png`, width: 512, height: 512 },
      image: `${site.url}/opengraph-image`,
      description: site.description,
      foundingDate: site.founded,
      founder: {
        "@type": "Person",
        "@id": founderId,
        name: site.founder,
        jobTitle: "Founder & Creative Director",
        worksFor: { "@id": orgId },
        url: `${site.url}/about`,
        knowsAbout: ["Creative direction", "Project management", "Storytelling", "Animation"],
      },
      location: [
        { "@type": "Place", name: "Colorado", address: { "@type": "PostalAddress", addressRegion: "CO", addressCountry: "US" } },
        { "@type": "Place", name: "Los Angeles", address: { "@type": "PostalAddress", addressLocality: "Los Angeles", addressRegion: "CA", addressCountry: "US" } },
      ],
      areaServed: { "@type": "Country", name: "United States" },
      slogan: site.tagline,
      sameAs: Object.values(site.social),
      knowsAbout: ["Film production", "Animation", "Motion graphics", "Projection mapping", "Experiential design", "Brand development", "Creative direction", "Creative workflow consulting"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Fourfront services",
        itemListElement: practices.map((p) => ({
          "@type": "OfferCatalog",
          name: p.name,
          itemListElement: p.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: `${site.url}/services#${s.slug}` },
          })),
        })),
      },
    },
    { "@type": "WebSite", "@id": websiteId, url: site.url, name: "Fourfront", inLanguage: "en-US", publisher: { "@id": orgId } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute("data-js","");setTimeout(function(){if(!window.__ffReveal)document.documentElement.removeAttribute("data-js")},2500)`,
          }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <SmoothScroll />
        <PageTransitions />
        <Cursor />
        <JsonLd data={structured} />
      </body>
    </html>
  );
}
