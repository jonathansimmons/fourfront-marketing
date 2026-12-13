import type { Metadata } from "next";
import { orgId, pageLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { Terrain } from "@/components/fx/terrain";
import { CountUp, ExpandMedia, Parallax } from "@/components/fx/scroll-fx";
import { Media } from "@/components/media";
import { Vimeo } from "@/components/vimeo";
import { Eyebrow, Lines, accentBg, accentText } from "@/components/ui";
import { site, work } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) return {};
  return pageMeta({
    title: `${w.title}: ${w.client} case study`,
    description: w.summary,
    path: `/work/${w.slug}`,
    image: { url: `/media/og/${w.slug}.jpg`, alt: w.hero.alt },
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const idx = work.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const w = work[idx];
  const next = work[(idx + 1) % work.length];
  const url = `${site.url}/work/${w.slug}`;

  return (
    <article>
      <header className="grain relative overflow-hidden bg-ink pt-36 text-bone sm:pt-44">
        <Terrain className="absolute inset-x-0 top-0 h-[85vh] w-full" seed={idx * 7 + 3} />
        <div className="absolute inset-x-0 top-[55vh] h-[30vh] bg-gradient-to-b from-transparent to-ink" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="eyebrow text-bone/50">
            <Link href="/work" className="hover:text-gold">
              Work
            </Link>{" "}
            / <span className={accentText[w.accent]}>{w.client}</span>
          </nav>
          <Lines lines={[w.title]} className="display mt-6 max-w-5xl text-[clamp(2.8rem,8vw,7rem)] leading-[0.95]" />
          <p data-reveal style={{ ["--d" as string]: "250ms" }} className="mt-6 max-w-2xl text-xl text-bone/75">
            {w.summary}
          </p>
          <dl data-reveal style={{ ["--d" as string]: "350ms" }} className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-sm md:grid-cols-4">
            {[
              ["Client", w.client],
              ["Location", w.location],
              ["Year", w.years],
              ["Disciplines", w.disciplines.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-bone/45">{k}</dt>
                <dd className="mt-2 text-bone/90">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ExpandMedia className="relative mt-14 aspect-[16/9] max-h-[100svh] w-full bg-ink-2">
          <Media media={w.hero} priority sizes="100vw" />
        </ExpandMedia>
      </header>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="eyebrow flex items-center gap-3 text-navy/70">
                <span className="h-px w-8 bg-current opacity-50" />
                Results
              </h2>
              <ul className="mt-6 space-y-6">
                {w.outcomes.map((o) => (
                  <li key={o.label} className="border-t border-ink/15 pt-4" data-reveal>
                    <CountUp value={o.value} className="display block text-6xl tracking-tight text-ink" />
                    <span className="mt-1 block text-ink/65">{o.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="space-y-16 lg:col-span-7 lg:col-start-6">
            <Block title="The challenge" accent={w.accent} paras={w.challenge} />
            <Block title="Our approach" accent={w.accent} paras={w.approach} />
            <div data-reveal className={`leaf-r ${accentBg[w.accent]} p-8 text-ink sm:p-10`}>
              <p className="eyebrow opacity-70">The result</p>
              <p className="display mt-4 text-2xl leading-snug sm:text-3xl">{w.result}</p>
            </div>
          </div>
        </div>
      </section>

      {w.vimeo && (
        <section className="bg-ink py-20 sm:py-28">
          <div className={`mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 ${w.vimeo.length > 1 ? "md:grid-cols-2" : ""}`}>
            {w.vimeo.map((v, i) => (
              <div key={v.id} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                <Vimeo {...v} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="eyebrow flex items-center gap-3 text-navy/70">
            <span className="h-px w-8 bg-current opacity-50" />
            Behind the scenes
          </h2>
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {w.gallery.map((m, i) => (
              <Parallax key={m.src + i} speed={[0.06, 0.16, 0.1][i % 3]} className="break-inside-avoid">
                <figure data-reveal className="overflow-hidden rounded-xl bg-ink">
                  <div style={{ aspectRatio: `${m.w} / ${m.h}` }} className="transition duration-700 hover:scale-[1.03]">
                    <Media media={m} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                  </div>
                  <figcaption className="sr-only">{m.alt}</figcaption>
                </figure>
              </Parallax>
            ))}
          </div>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group block bg-ink text-bone">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-20 sm:px-8 sm:py-28">
          <div>
            <p className="eyebrow text-bone/50">Next case study</p>
            <p className="display mt-3 text-[clamp(2.2rem,6vw,5rem)] leading-none transition group-hover:text-gold">{next.title}</p>
          </div>
          <span className="grid size-20 place-items-center rounded-full bg-gold text-3xl text-ink transition duration-500 group-hover:translate-x-2">→</span>
        </div>
      </Link>

      <Cta />

      <JsonLd
        data={pageLd({
          path: `/work/${w.slug}`,
          name: `${w.title}: ${w.client} case study`,
          description: w.summary,
          crumbs: [
            { name: "Work", path: "/work" },
            { name: w.title, path: `/work/${w.slug}` },
          ],
          extra: [
            {
              "@type": "CreativeWork",
              "@id": `${url}#work`,
              name: w.title,
              headline: `${w.title}: ${w.client}`,
              abstract: w.summary,
              text: [...w.challenge, ...w.approach, w.result].join(" "),
              url,
              image: `${site.url}/media/og/${w.slug}.jpg`,
              creator: { "@id": orgId },
              sourceOrganization: { "@type": "Organization", name: w.client },
              locationCreated: { "@type": "Place", name: w.location },
              dateCreated: w.years.slice(0, 4),
              keywords: w.disciplines.join(", "),
              mainEntityOfPage: { "@id": `${url}#webpage` },
            },
          ],
        })}
      />
    </article>
  );
}

function Block({ title, paras, accent }: { title: string; paras: string[]; accent: keyof typeof accentBg }) {
  return (
    <div data-reveal>
      <h2 className="display flex items-center gap-4 text-3xl sm:text-4xl">
        <span className={`size-3 rounded-[3px_3px_3px_8px] ${accentBg[accent]}`} />
        {title}
      </h2>
      <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/75">
        {paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}
