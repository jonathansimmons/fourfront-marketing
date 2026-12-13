import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { Media } from "@/components/media";
import { PageHero, accentBg, accentText } from "@/components/ui";
import { work } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work: film, projection mapping & animation case studies",
  description:
    "Case studies from Fourfront: five years of ARC Conference atmosphere, a cinematic Easter film delivered 25% under budget, and remote-produced content for Medtronic and Walmart.",
  alternates: { canonical: "/work" },
};

export default function WorkIndex() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={["Stories we’ve", "taken somewhere new."]}
        intro="Every project starts with a goal and a budget, and ends with something people feel. Here’s how a few of them came together."
      />
      <section className="bg-ink pb-28 text-bone">
        <div className="mx-auto grid max-w-7xl gap-x-6 gap-y-16 px-5 sm:px-8 md:grid-cols-2">
          {work.map((w, i) => (
            <Link key={w.slug} href={`/work/${w.slug}`} data-reveal style={{ ["--d" as string]: `${(i % 2) * 120}ms` }} className={`group ${i === 0 ? "md:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden bg-ink-2 ${i === 0 ? "leaf aspect-[16/9] md:aspect-[21/9]" : i % 2 ? "leaf-r aspect-[4/3]" : "leaf aspect-[4/3]"}`}>
                <Media media={w.cover} sizes={i === 0 ? "100vw" : "(min-width:768px) 50vw, 100vw"} priority={i === 0} className="transition duration-1000 group-hover:scale-105" />
                <span className={`absolute top-4 left-4 eyebrow rounded-full ${accentBg[w.accent]} px-3 py-1.5 text-[0.62rem] text-ink`}>{w.disciplines.join(" · ")}</span>
              </div>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-xl">
                  <p className="eyebrow text-bone/50">
                    {w.client} · {w.location} · {w.years}
                  </p>
                  <h2 className="display mt-2 text-3xl transition group-hover:text-gold sm:text-4xl">{w.title}</h2>
                  <p className="mt-3 text-bone/70">{w.summary}</p>
                </div>
                <p className={`display text-5xl ${accentText[w.accent]}`}>{w.stat.value}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Cta title="Your story could be next." />
    </>
  );
}
