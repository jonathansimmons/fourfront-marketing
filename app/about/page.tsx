import { pageLd, pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { Mark } from "@/components/logo";
import { Button, Eyebrow, accentBg } from "@/components/ui";
import { UnboxHero } from "@/components/unbox-hero";
import { elements, practices, site } from "@/lib/content";

export const metadata = pageMeta({
  title: "About the studio: founder, principles & the four elements",
  description:
    "Fourfront is a creative studio founded in 2018 by Andrew Friedrichs, based in Colorado and Los Angeles. Every project is held to four standards: honesty, innovation, quality, and measurability.",
  path: "/about",
});

const principles = [
  { t: "Put people first.", b: "Compassion comes first in every interaction, and every creative decision is made the same way." },
  { t: "Be authentic.", b: "We work with passion and give honest feedback. We don’t cut corners." },
  { t: "Be better than yesterday.", b: "We’re always growing. When we make mistakes (and we will), we treat them as opportunities." },
  { t: "Share joy.", b: "Creativity is mined from the deep, and joy is the fuel that keeps the drill turning. Above all, we practice gratitude." },
];

export default function About() {
  return (
    <>
      <UnboxHero intro="Our work takes many forms, but it’s all done to the same standard. We start every project from boundless potential and work toward the best answer for that opportunity." />

      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <div className="grid grid-cols-5 grid-rows-6 gap-3" style={{ aspectRatio: "1 / 1" }}>
              <div className="leaf relative col-span-3 row-span-6 overflow-hidden bg-ink">
                <Image src="/media/work/taras/portrait.webp" alt="Directing an interview on set" fill sizes="(min-width:1024px) 30vw, 60vw" className="object-cover" />
              </div>
              <div className="relative col-span-2 row-span-3 overflow-hidden rounded-xl bg-ink">
                <Image src="/media/work/arc/bts-5.webp" alt="Visitors inside an experiential installation" fill sizes="20vw" className="object-cover" />
              </div>
              <div className="leaf-r relative col-span-2 row-span-3 overflow-hidden bg-ink">
                <Image src="/media/edit-monitor.webp" alt="An edit in progress on a studio monitor" fill sizes="20vw" className="object-cover" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <Eyebrow className="text-navy/70">Who we are</Eyebrow>
            <h2 data-reveal className="display mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.02]">
              Experienced guides for the road less traveled.
            </h2>
            <div data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">
              <p>
                {site.founder} started Fourfront in {site.founded} after nearly a decade as a full-time creative at two churches and a nonprofit, while also serving corporate clients. The goal was simple: give organizations access to creative work that’s sustainable, not just spectacular.
              </p>
              <p>
                Today Fourfront is a lean core studio with a national network of artists and experts. We staff each project with the right specialists, from animators and cinematographers to fabricators and projection designers, and direct the whole thing as one team.
              </p>
              <p>
                Andrew’s own specialties are creative direction, project management, storytelling, and animation. Off the clock it’s experiential storytelling, college football, and custom mechanical keyboards.
              </p>
            </div>
            <div className="mt-10">
              <Button href="/manifesto" variant="ink">
                Read the manifesto
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="elements" className="bg-ink py-24 text-bone sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow className="text-gold">The four elements of creativity</Eyebrow>
              <h2 data-reveal className="display mt-5 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] leading-[1]">
                All four, in balance, every time.
              </h2>
            </div>
            <Mark className="h-14 w-auto" />
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2">
            {elements.map((e, i) => (
              <article key={e.name} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="relative bg-ink p-8 sm:p-12">
                <span className={`block h-1.5 w-14 rounded-full ${accentBg[e.accent]}`} />
                <h3 className="display mt-8 text-4xl sm:text-5xl">{e.name}</h3>
                <p className="display mt-2 text-xl text-bone/60 italic">{e.line}</p>
                <p className="mt-6 max-w-lg leading-relaxed text-bone/75">{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow className="text-navy/70">How we work</Eyebrow>
          <ol className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.t} data-reveal style={{ ["--d" as string]: `${(i % 2) * 100}ms` }} className="flex gap-6">
                <span className="display text-6xl leading-none text-navy/25">{i + 1}</span>
                <div>
                  <h3 className="display text-3xl">{p.t}</h3>
                  <p className="mt-3 text-lg text-ink/70">{p.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="glance" className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="glance" className="display text-[clamp(2rem,4vw,3.2rem)] leading-none">
            Fourfront at a glance
          </h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["What we are", "Fourfront is a creative studio that makes film, motion, and immersive experiences, and consults on creative strategy and workflow."],
              ["Founded", `Founded in ${site.founded} by ${site.founder}, a creative director with nearly a decade of in-house experience at churches and a nonprofit.`],
              ["Where we are", `Based in ${site.locations.join(" and ")}, working with organizations across the United States.`],
              ["What we make", practices[0].services.map((s) => s.name).join(", ") + "."],
              ["How we consult", practices[1].services.map((s) => s.name).join(", ") + "."],
              ["Who we work with", "Churches and ministries, nonprofits, conferences and events, and corporate teams."],
            ].map(([k, v]) => (
              <div key={k} className="bg-bone p-7">
                <dt className="eyebrow text-ink/50">{k}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-ink/80">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Cta title="Welcome to the Fourfront." body="Interested in working with us? We’d love to hear where you’re headed." />
      <JsonLd data={pageLd({ type: "AboutPage", path: "/about", name: "About Fourfront", description: "Who Fourfront is, who founded it, and the principles behind the work.", crumbs: [{ name: "About", path: "/about" }] })} />
    </>
  );
}
