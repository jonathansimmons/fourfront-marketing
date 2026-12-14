import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { Faq } from "@/components/faq";
import { ElementsAssemble } from "@/components/home/elements-assemble";
import { Hero } from "@/components/home/hero";
import { JourneyRoute } from "@/components/home/journey-route";
import { WorkStrip } from "@/components/home/work-strip";
import { Eyebrow, SectionHead, accentBg, accentText } from "@/components/ui";
import { clients, faqs, practices, site } from "@/lib/content";
import { pageLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  absolute: true,
  title: "Fourfront | Creative studio for film, motion & experiential design",
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Thesis />
      <Practices />
      <WorkStrip />
      <ElementsAssemble />
      <JourneyRoute />
      <Founder />
      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow="Questions" title="Straight answers." />
            <Link href="/contact#faq" className="mt-8 inline-block text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4">
              All questions →
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs.filter((f) => f.home)} />
          </div>
        </div>
      </section>
      <Cta />
      <JsonLd data={pageLd({ path: "/", name: "Fourfront", description: site.description })} />
    </>
  );
}

function Marquee() {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Selected clients" className="overflow-hidden border-y border-white/10 bg-ink py-6 text-bone/60">
      <div className="flex w-max animate-marquee gap-12 pr-12">
        {row.map((c, i) => (
          <span key={i} className="display flex items-center gap-12 text-2xl whitespace-nowrap italic sm:text-3xl" aria-hidden={i >= clients.length}>
            {c}
            <span className="size-2 rotate-45 bg-gold/60" />
          </span>
        ))}
      </div>
    </section>
  );
}

function Thesis() {
  return (
    <section className="bg-paper py-24 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow className="text-navy/70">Why we exist</Eyebrow>
          <h2 data-reveal className="display mt-6 text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[1.02] text-ink">
            There’s no substitute for a <em className="wonk text-navy italic">well-developed</em> creative solution.
          </h2>
          <div data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink/75">
            <p>
              You’ve felt it: the film that made the room go quiet, the space you walked into and remembered. Joy, urgency, heartbreak, motivation. It’s never an accident, and no off-the-shelf product can fake it.
            </p>
            <p>
              We’re the experienced guides for that journey. We make the work with you, or help your team make it, with the same four standards every time:{" "}
              <strong className="font-semibold text-ink">honesty, innovation, quality, and measurability.</strong>
            </p>
          </div>
        </div>
        <div className="lg:col-span-5" data-reveal style={{ ["--d" as string]: "200ms" }}>
          <div className="leaf relative aspect-[4/5] overflow-hidden bg-ink">
            <Image src="/media/work/taras/seated.webp" alt="Tara seated on a fabric-draped set during filming" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute right-4 bottom-4 left-[max(1rem,calc(var(--leaf)*.6))] rounded-xl bg-ink/80 p-4 text-bone backdrop-blur">
              <p className="eyebrow text-gold">Tara’s Story · 2022</p>
              <p className="mt-1 text-sm text-bone/80">Two shoot days, one room, 25% under the previous year’s budget.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Practices() {
  return (
    <section className="bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow="Two ways in" title="We make it, or we help your team make it." intro="Most studios only sell production. We also help creative teams work better, because a great piece is easier to repeat than to rescue." />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {practices.map((p, i) => (
            <article
              key={p.id}
              data-reveal
              style={{ ["--d" as string]: `${i * 120}ms` }}
              className={`group relative flex flex-col overflow-hidden p-8 sm:p-12 ${i === 0 ? "leaf bg-ink text-bone" : "leaf-r bg-navy text-bone"}`}
            >
              <span className={`absolute -top-4 -right-4 size-16 sm:size-28 rounded-[1.25rem_1.25rem_1.25rem_3.5rem] ${accentBg[p.accent]} opacity-90 transition duration-700 group-hover:rotate-12`} />
              <p className={`eyebrow ${accentText[p.accent]}`}>{p.kicker}</p>
              <h3 className="display mt-4 pr-10 text-4xl sm:pr-0 sm:text-5xl">{p.name}</h3>
              <p className="mt-4 max-w-md text-lg text-bone/75">{p.promise}</p>
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {p.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services#${s.slug}`} className="flex items-baseline justify-between gap-6 py-5 transition hover:pl-2">
                      <span>
                        <span className="display block text-xl sm:text-2xl">{s.name}</span>
                        <span className="mt-1 block text-sm text-bone/60">{s.summary}</span>
                      </span>
                      <span aria-hidden="true" className={accentText[p.accent]}>
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="bg-bone py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <div className="leaf-r relative aspect-square overflow-hidden bg-ink">
            <Image src="/media/film-set.webp" alt="A Fourfront film set with camera, lights, and monitors" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <figure className="lg:col-span-7" data-reveal style={{ ["--d" as string]: "120ms" }}>
          <Eyebrow className="text-navy/70">From the founder</Eyebrow>
          <blockquote className="display mt-6 text-[clamp(1.6rem,2.7vw,2.4rem)] leading-[1.18] text-ink">
            “I started Fourfront in 2018 to create greater access to sustainable creative for ministries. Today we help more organizations, in more contexts, connect their vision to creative solutions. And we get to make really cool stuff.”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span className="display grid size-14 place-items-center rounded-full bg-ink text-xl text-gold">AF</span>
            <span>
              <span className="block font-semibold">{site.founder}</span>
              <span className="text-sm text-ink/60">Founder & Creative Director · a decade in-house before going independent</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
