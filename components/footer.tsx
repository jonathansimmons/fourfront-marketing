import Link from "next/link";
import { nav, practices, site, work } from "@/lib/content";
import { Mark, Wordmark } from "./logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Mark className="h-8 w-auto" />
            <p className="display mt-6 max-w-sm text-2xl leading-snug text-bone/90">
              A creative studio for organizations taking their story into uncharted territory.
            </p>
            <p className="eyebrow mt-6 text-bone/50">
              {site.locations.join(" ⇄ ")} · Est. {site.founded}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
          <FooterCol title="Studio" links={[...nav.map((n) => ({ href: n.href, label: n.label })), { href: "/contact", label: "Contact" }]} />
          <FooterCol title="Services" links={practices.flatMap((p) => p.services.map((s) => ({ href: `/services#${s.slug}`, label: s.name })))} />
          <FooterCol
            title="Elsewhere"
            links={[
              ...work.map((w) => ({ href: `/work/${w.slug}`, label: w.title })),
              { href: site.social.vimeo, label: "Vimeo" },
              { href: site.social.instagram, label: "Instagram" },
            ]}
          />
          </div>
        </div>
      </div>
      <div className="pointer-events-none mx-auto max-w-[1600px] px-3 text-bone/[0.06]" aria-hidden="true">
        <Wordmark className="h-auto w-full" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-6 text-xs text-bone/50 sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Fourfront. All rights reserved.</p>
        <p>Honesty · Innovation · Quality · Measurability</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow text-bone/50">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            {l.href.startsWith("http") ? (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-bone/80 transition hover:text-gold">
                {l.label} ↗
              </a>
            ) : (
              <Link href={l.href} className="text-bone/80 transition hover:text-gold">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
