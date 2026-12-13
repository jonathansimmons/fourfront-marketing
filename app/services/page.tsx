import { orgId, pageLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { ServiceScroller } from "@/components/service-scroller";
import { JsonLd } from "@/components/json-ld";
import { Eyebrow, PageHero, accentBg, accentText } from "@/components/ui";
import { journey, practices, site } from "@/lib/content";

export const metadata = pageMeta({
  title: "Services: film, motion, experiential design & creative consulting",
  description:
    "Fourfront produces film, animation, projection mapping, experiential spaces, and brand campaigns, and consults on outsourcing strategy, for-hire creative direction, and creative workflow.",
  path: "/services",
});


export default function Services() {
  return (
    <>
      <PageHero
        seed={29}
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
            </div>

            <ServiceScroller practice={p} index={pi} />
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
        data={pageLd({
          path: "/services",
          name: "Fourfront services",
          description: "Film, motion, experiential design, brand, and creative consulting services from Fourfront.",
          crumbs: [{ name: "Services", path: "/services" }],
          extra: practices.flatMap((p) =>
            p.services.map((s) => ({
              "@type": "Service",
              "@id": `${site.url}/services#${s.slug}`,
              name: s.name,
              serviceType: p.name,
              description: s.body,
              provider: { "@id": orgId },
              areaServed: { "@type": "Country", name: "United States" },
            })),
          ),
        })}
      />
    </>
  );
}
