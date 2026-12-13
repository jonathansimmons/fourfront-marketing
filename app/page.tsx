import Image from "next/image";
import Link from "next/link";
import { Contours } from "@/components/contours";
import { Cta } from "@/components/cta";
import { Faq } from "@/components/faq";
import { MarkMosaic } from "@/components/mark-mosaic";
import { Media } from "@/components/media";
import { Button, Eyebrow, Lines, SectionHead, accentBg, accentText } from "@/components/ui";
import { clients, elements, faqs, journey, practices, site, work } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Thesis />
      <Practices />
      <SelectedWork />
      <Elements />
      <Journey />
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
    </>
  );
}

function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-bone">
      <Contours className="absolute inset-0 h-full w-full text-teal/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pt-32 pb-12 sm:px-8 sm:pb-16">
        <Eyebrow className="text-gold">
          Creative studio<span className="hidden sm:inline"> · {site.locations.join(" ⇄ ")}</span>
        </Eyebrow>
        <Lines
          className="display mt-6 text-[clamp(3.2rem,10.5vw,10rem)] leading-[0.88] tracking-[-0.035em]"
          lines={[
            "Take your story",
            <>
              into <em className="wonk text-gold italic">uncharted</em>
            </>,
            "territory.",
          ]}
        />
        <div className="mt-12 grid items-end gap-10 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal style={{ ["--d" as string]: "450ms" }}>
            <p className="text-lg leading-relaxed text-bone/80 sm:text-xl">
              Fourfront makes film, motion, and immersive experiences for organizations with something to say, and helps their creative teams keep making great work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">Start a project</Button>
              <Button href="/work" variant="ghost">
                See the work
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7 lg:-mt-44 lg:pl-6 xl:-mt-56">
            <MarkMosaic />
          </div>
        </div>
      </div>
    </section>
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
            <div className="absolute inset-x-4 bottom-4 rounded-xl bg-ink/80 p-4 text-bone backdrop-blur">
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

function SelectedWork() {
  return (
    <section className="bg-ink py-24 text-bone sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Selected work" title="Proof, not promises." />
          <Link href="/work" className="text-sm font-semibold text-gold underline decoration-2 underline-offset-4">
            All case studies →
          </Link>
        </div>
        <div className="mt-16 space-y-24 sm:space-y-32">
          {work.map((w, i) => (
            <Link key={w.slug} href={`/work/${w.slug}`} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12" data-reveal>
              <div className={`relative aspect-[16/10] overflow-hidden bg-ink-2 lg:col-span-7 ${i % 2 ? "leaf-r lg:order-2" : "leaf"}`}>
                <Media media={w.cover} sizes="(min-width:1024px) 58vw, 100vw" className="transition duration-1000 group-hover:scale-105" />
                <span className={`absolute top-4 left-4 eyebrow rounded-full ${accentBg[w.accent]} px-3 py-1.5 text-[0.62rem] text-ink`}>{w.disciplines[0]}</span>
              </div>
              <div className="lg:col-span-5">
                <p className="eyebrow text-bone/50">
                  {w.client} · {w.years}
                </p>
                <h3 className="display mt-3 text-4xl transition group-hover:text-gold sm:text-5xl">{w.title}</h3>
                <p className="mt-4 text-lg text-bone/70">{w.summary}</p>
                <div className="mt-8 flex items-baseline gap-4 border-t border-white/10 pt-6">
                  <span className={`display shrink-0 text-4xl whitespace-nowrap sm:text-6xl ${accentText[w.accent]}`}>{w.stat.value}</span>
                  <span className="max-w-[16rem] text-sm text-bone/60">{w.stat.label}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Elements() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="The four elements"
          title={
            <>
              Four standards. <span className="text-navy/60">Every project.</span>
            </>
          }
          intro="It’s in our name. Every piece of work that moves people balances the same four elements, and we hold every project to all of them."
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {elements.map((e, i) => (
            <article key={e.name} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="group relative flex min-h-[22rem] flex-col overflow-hidden rounded-2xl bg-bone p-7 ring-1 ring-ink/5">
              <span className={`absolute inset-x-0 bottom-0 h-1.5 ${accentBg[e.accent]} origin-left transition-all duration-700 group-hover:h-full`} />
              <div className="relative flex flex-1 flex-col">
                <span className="eyebrow text-ink/50">0{i + 1}</span>
                <h3 className="display mt-10 text-4xl">{e.name}</h3>
                <p className="display mt-2 text-lg text-ink/70 italic">{e.line}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70 transition group-hover:text-ink">{e.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-24 text-bone sm:py-32">
      <Contours className="absolute inset-0 h-full w-full text-violet/20" seed={21} peaks={[[200, 200, 18]]} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow="How we work" title="The creative journey." intro="Every engagement, whether it’s a film or a workflow overhaul, follows the same route." />
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden="true" className="absolute top-6 right-0 left-0 hidden border-t border-dashed border-bone/25 lg:block" />
          {journey.map((j, i) => (
            <li key={j.step} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }} className="relative">
              <span className={`relative grid size-12 place-items-center rounded-full ${accentBg[elements[i].accent]} font-mono text-sm font-semibold text-ink`}>0{i + 1}</span>
              <h3 className="display mt-6 text-3xl">{j.step}</h3>
              <p className="mt-3 text-bone/70">{j.body}</p>
            </li>
          ))}
        </ol>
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
