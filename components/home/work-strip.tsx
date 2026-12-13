"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";
import { work } from "@/lib/content";
import { Media } from "../media";
import { Eyebrow, accentBg, accentText } from "../ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Case studies as a film strip: pinned, scrolled sideways, frames parallax inside.
export function WorkStrip() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const dist = () => t.scrollWidth - innerWidth;
        const slide = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        t.querySelectorAll<HTMLElement>("[data-parallax]").forEach((m) => {
          gsap.fromTo(m, { xPercent: -9 }, { xPercent: 9, ease: "none", scrollTrigger: { trigger: m.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true } });
        });
        t.querySelectorAll<HTMLElement>("[data-num]").forEach((n) => {
          gsap.fromTo(n, { xPercent: 40 }, { xPercent: -40, ease: "none", scrollTrigger: { trigger: n.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true } });
        });
        gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ink text-bone lg:h-[100svh] motion-reduce:lg:h-auto">
      <div ref={track} className="flex flex-col gap-20 px-5 py-24 sm:px-8 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-[5vw] lg:px-[6vw] lg:py-0 motion-reduce:lg:w-auto motion-reduce:lg:flex-col motion-reduce:lg:py-24">
        <div className="shrink-0 lg:w-[30vw]">
          <Eyebrow className="text-bone/60">Selected work</Eyebrow>
          <h2 className="display mt-5 text-[clamp(2.6rem,5.5vw,5.5rem)] leading-[0.95]">
            Proof,
            <br />
            not <em className="text-gold italic">promises.</em>
          </h2>
          <p className="mt-6 max-w-sm text-lg text-bone/65">Three stories, three very different briefs. Every one started with a goal and ended with something people felt.</p>
          <p className="eyebrow mt-10 hidden items-center gap-3 text-bone/40 lg:flex">
            Scroll <span className="h-px w-16 bg-current" /> →
          </p>
        </div>

        {work.map((w, i) => (
          <Link key={w.slug} href={`/work/${w.slug}`} data-cursor="View" className="group relative shrink-0 lg:w-[64vw] xl:w-[58vw]">
            <span
              data-num
              aria-hidden="true"
              className="display pointer-events-none absolute -top-[0.42em] right-0 z-10 text-[clamp(6rem,16vw,15rem)] leading-none text-transparent italic [-webkit-text-stroke:1.5px_rgba(248,246,242,.35)] lg:-top-[0.5em]"
            >
              0{i + 1}
            </span>
            <div className={`relative aspect-[16/10] overflow-hidden bg-ink-2 ${i % 2 ? "leaf-r" : "leaf"}`}>
              <div data-parallax className="absolute inset-y-0 -right-[12%] -left-[12%]">
                <Media media={w.cover} sizes="(min-width:1024px) 64vw, 100vw" className="transition duration-[1.4s] ease-out group-hover:scale-105" />
              </div>
              <span className={`absolute top-4 left-4 eyebrow rounded-full ${accentBg[w.accent]} px-3 py-1.5 text-[0.62rem] text-ink`}>{w.disciplines.slice(0, 2).join(" · ")}</span>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="eyebrow text-bone/50">
                  {w.client} · {w.years}
                </p>
                <h3 className="display mt-2 text-3xl transition group-hover:text-gold sm:text-5xl">{w.title}</h3>
              </div>
              <div className="flex items-baseline gap-3 lg:block lg:text-right">
                <span className={`display block text-4xl whitespace-nowrap sm:text-6xl ${accentText[w.accent]}`}>{w.stat.value}</span>
                <span className="block max-w-[15rem] text-sm text-bone/55">{w.stat.label}</span>
              </div>
            </div>
          </Link>
        ))}

        <Link href="/work" data-cursor="View" className="group grid shrink-0 place-items-center lg:h-[60vh] lg:w-[24vw]">
          <span className="grid size-40 place-items-center rounded-full border border-bone/25 text-center transition duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-ink lg:size-56">
            <span className="display text-2xl">
              All work
              <br />→
            </span>
          </span>
        </Link>
      </div>
      <div className="absolute inset-x-[6vw] bottom-8 hidden h-px bg-white/10 lg:block">
        <div data-progress className="h-full origin-left scale-x-0 bg-gold" />
      </div>
    </section>
  );
}
