import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { Eyebrow, PageHero, accentBg, accentText } from "@/components/ui";
import { journey, practices, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services: film, motion, experiential design & creative consulting",
  description:
    "Fourfront produces film, animation, projection mapping, experiential spaces, and brand campaigns, and consults on outsourcing strategy, for-hire creative direction, and creative workflow.",
  alternates: { canonical: "/services" },
};

const photos = { create: "/media/stage-led.webp", consult: "/media/edit-bay.webp" } as const;

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={["There’s no shortcut", "to resonating."]}
        intro="Whatever the feeling (joy, urgency, heartbreak, motivation), it’s never an accident. It comes from vision and expertise working together. We bring the expertise two ways."
      >
        <div data-reveal style={{ ["--d" as string]: "450ms" }} className="mt-10 flex flex-wrap gap-3">
          {practices.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm transition hover:border-gold hover:text-gold">
              <span className={`size-2.5 rounded-sm ${accentBg[p.accent]}`} />
              {p.name}
            </a>
          ))}
        </div>
      </PageHero>

      {practices.map((p, pi) => (
        <section key={p.id} id={p.id} className={`scroll-mt-24 py-24 sm:py-32 ${pi % 2 ? "bg-bone" : "bg-paper"}`}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Eyebrow className={pi ? "text-navy/70" : "text-navy/70"}>
                  0{pi + 1} · {p.kicker}
                </Eyebrow>
                <h2 data-reveal className="display mt-5 text-[clamp(2.6rem,6vw,5rem)] leading-[0.98]">
                  {p.name}
                </h2>
                <p data-reveal style={{ ["--d" as string]: "100ms" }} className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
                  {p.intro}
                </p>
              </div>
              <div className="lg:col-span-5" data-reveal style={{ ["--d" as string]: "200ms" }}>
                <div className={`relative aspect-[4/3] overflow-hidden bg-ink ${pi ? "leaf-r" : "leaf"}`}>
                  <Image src={photos[p.id]} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                  <span className={`absolute inset-0 ${accentBg[p.accent]} opacity-25 mix-blend-multiply`} />
                </div>
              </div>
            </div>

            <div className="mt-16 divide-y divide-ink/15 border-y border-ink/15">
              {p.services.map((s, i) => (
                <article key={s.slug} id={s.slug} className="grid scroll-mt-28 gap-6 py-12 lg:grid-cols-12" data-reveal>
                  <div className="lg:col-span-4">
                    <span className={`eyebrow ${accentText[p.accent] === "text-gold" ? "text-navy/60" : "text-ink/50"}`}>
                      {pi + 1}.{i + 1}
                    </span>
                    <h3 className="display mt-2 text-3xl sm:text-4xl">{s.name}</h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="display text-xl text-ink/90 italic">{s.summary}</p>
                    <p className="mt-4 leading-relaxed text-ink/70">{s.body}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2 lg:col-span-3">
                    {s.deliverables.map((d) => (
                      <li key={d} className="rounded-full border border-ink/15 bg-bone/60 px-3 py-1.5 text-sm text-ink/75">
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-ink py-24 text-bone sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow className="text-gold">How an engagement runs</Eyebrow>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((j, i) => (
              <li key={j.step} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="bg-ink p-8">
                <span className="font-mono text-sm text-gold">0{i + 1}</span>
                <h3 className="display mt-6 text-3xl">{j.step}</h3>
                <p className="mt-3 text-bone/70">{j.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-bone/60">
            Want specifics?{" "}
            <Link href="/contact#faq" className="text-gold underline underline-offset-4">
              See how our consultations are structured
            </Link>
            .
          </p>
        </div>
      </section>

      <Cta title="Not sure which you need?" body="Most people aren’t. Tell us what you’re trying to do and we’ll recommend the lightest path that gets you there." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": practices.flatMap((p) =>
            p.services.map((s) => ({
              "@type": "Service",
              "@id": `${site.url}/services#${s.slug}`,
              name: s.name,
              serviceType: p.name,
              description: s.body,
              provider: { "@id": `${site.url}/#organization` },
              areaServed: "US",
            })),
          ),
        }}
      />
    </>
  );
}
