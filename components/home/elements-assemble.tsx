"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { elements } from "@/lib/content";
import { MARK_BLOCKS } from "../logo";
import { Eyebrow, accentBg } from "../ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const radius = ["6px 34.9% 6px 34.9%", "6px 6px 6px 34.9% / 6px 6px 6px 15.9%", "6px 6px 15.9% 6px / 6px 6px 34.9% 6px", "6px 6px 34.9% 6px"];
// Where each block starts before it locks into the mark.
const scatter = [
  { x: -60, y: -55, r: -38 },
  { x: -20, y: 70, r: 24 },
  { x: 55, y: -70, r: 30 },
  { x: 70, y: 60, r: -26 },
];

// The four elements literally assemble the Fourfront mark.
export function ElementsAssemble() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const blocks = gsap.utils.toArray<HTMLElement>("[data-block]");
        const texts = gsap.utils.toArray<HTMLElement>("[data-el-text]");
        const counters = gsap.utils.toArray<HTMLElement>("[data-el-count]");
        blocks.forEach((b, i) => gsap.set(b, { xPercent: scatter[i].x * 4, yPercent: scatter[i].y * 4, rotate: scatter[i].r, scale: 0.7, autoAlpha: 0.15 }));
        gsap.set(texts, { autoAlpha: 0, y: 50 });
        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=320%", scrub: 1, pin: true, anticipatePin: 1 },
        });
        blocks.forEach((b, i) => {
          const at = i * 1.2;
          tl.to(b, { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1 }, at)
            .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.35)
            .to(counters, { yPercent: -100 * i, duration: 0.5 }, at + 0.35);
          if (i < blocks.length - 1) tl.to(texts[i], { autoAlpha: 0, y: -50, duration: 0.4 }, at + 1.05);
        });
        tl.to("[data-mark-caption]", { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.1").to({}, { duration: 0.4 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-paper lg:h-[100svh] motion-reduce:lg:h-auto">
      {/* Desktop: pinned assembly */}
      <div className="mx-auto hidden h-full max-w-7xl grid-cols-12 items-center gap-10 px-8 lg:grid motion-reduce:lg:hidden">
        <div className="col-span-6">
          <div className="relative mx-auto aspect-[64/30.66] w-full max-w-[34rem]">
            {MARK_BLOCKS.map((b, i) => (
              <div
                key={b.key}
                data-block
                className={`absolute ${accentBg[elements[i].accent]} shadow-[0_30px_60px_-30px_rgba(11,15,58,.5)]`}
                style={{ left: pct(b.x, 64), top: pct(b.y, 30.66), width: pct(b.w, 64), height: pct(b.h, 30.66), borderRadius: radius[i] }}
              >
                <span className="eyebrow absolute bottom-2.5 left-3 text-[0.55rem] text-ink/70">{elements[i].name}</span>
              </div>
            ))}
          </div>
          <p data-mark-caption className="display invisible mt-14 translate-y-6 text-center text-2xl text-ink/70 italic opacity-0">
            Four elements. One Fourfront.
          </p>
        </div>
        <div className="col-span-6 col-start-7">
          <Eyebrow className="text-navy/70">The four elements</Eyebrow>
          <div className="mt-6 flex items-baseline gap-3 font-mono text-sm text-ink/50">
            <span className="relative inline-block h-[1.2em] overflow-hidden">
              <span className="flex flex-col">
                {elements.map((e, i) => (
                  <span key={e.name} data-el-count className="block h-[1.2em] leading-[1.2em]">
                    0{i + 1}
                  </span>
                ))}
              </span>
            </span>
            / 04
          </div>
          <div className="relative mt-6 min-h-[24rem]">
            {elements.map((e) => (
              <div key={e.name} data-el-text className="absolute inset-0">
                <h3 className="display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.95]">{e.name}</h3>
                <p className="display mt-4 text-2xl text-ink/70 italic">{e.line}</p>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">{e.body}</p>
                <span className={`mt-8 block h-1.5 w-24 rounded-full ${accentBg[e.accent]}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile and reduced motion: a simple stack */}
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:hidden motion-reduce:lg:block">
        <Eyebrow className="text-navy/70">The four elements</Eyebrow>
        <h2 className="display mt-5 text-[clamp(2.2rem,8vw,3.5rem)] leading-[1]">Four standards. Every project.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {elements.map((e, i) => (
            <article key={e.name} data-reveal className="relative overflow-hidden rounded-2xl bg-bone p-7">
              <span className={`absolute top-0 right-0 size-16 rounded-bl-[2rem] ${accentBg[e.accent]}`} />
              <span className="eyebrow text-ink/50">0{i + 1}</span>
              <h3 className="display mt-6 text-4xl">{e.name}</h3>
              <p className="display mt-2 text-lg text-ink/70 italic">{e.line}</p>
              <p className="mt-4 leading-relaxed text-ink/70">{e.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
