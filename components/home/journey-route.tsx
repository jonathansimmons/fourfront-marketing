"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { elements, journey } from "@/lib/content";
import { Contours } from "../contours";
import { Eyebrow, accentBg } from "../ui";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);

// Waypoints in a 1440 × 800 map.
const points = [
  { x: 170, y: 610 },
  { x: 540, y: 300 },
  { x: 930, y: 560 },
  { x: 1270, y: 210 },
];
const ROUTE = "M60 700 C 120 660, 140 640, 170 610 S 380 260, 540 300 S 760 640, 930 560 S 1150 220, 1270 210 S 1400 160, 1420 120";

// "How we work" as an expedition: the route draws itself as you scroll.
export function JourneyRoute() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const path = root.current!.querySelector<SVGPathElement>("[data-route]")!;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.set("[data-stop]", { autoAlpha: 0.25 });
        gsap.set("[data-pin-dot]", { scale: 0.4 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=220%", scrub: 1, pin: true, anticipatePin: 1 },
        });
        tl.to(path, { strokeDashoffset: 0, duration: 1 }, 0).to(
          "[data-traveler]",
          { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 1 },
          0,
        );
        // Light each stop as the traveler passes it (approximate fractions along the route).
        [0.08, 0.36, 0.62, 0.86].forEach((at, i) => {
          tl.to(`[data-stop="${i}"]`, { autoAlpha: 1, duration: 0.05 }, at).to(`[data-stop="${i}"] [data-pin-dot]`, { scale: 1, duration: 0.06, ease: "back.out(3)" }, at);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-ink text-bone lg:h-[100svh] motion-reduce:lg:h-auto">
      <Contours className="absolute inset-0 h-full w-full text-violet/20" seed={21} peaks={[[300, 260, 16], [1150, 640, 14]]} />

      <div className="relative mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:pt-28">
        <Eyebrow className="text-gold">How we work</Eyebrow>
        <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1]">The creative journey.</h2>
        <p className="mt-4 max-w-xl text-lg text-bone/65">Every engagement, a film or a workflow overhaul, follows the same route.</p>
      </div>

      {/* Desktop map */}
      <div className="absolute inset-x-0 bottom-[7vh] hidden lg:block motion-reduce:lg:hidden">
        <div className="relative mx-auto aspect-[1440/800] max-h-[64vh] w-full max-w-[min(100%,115vh)]">
          <svg viewBox="0 0 1440 800" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d={ROUTE} fill="none" stroke="rgba(248,246,242,.12)" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
            <path data-route d={ROUTE} fill="none" stroke="#FFC43E" strokeWidth="3" strokeLinecap="round" />
            <g data-traveler>
              <circle r="22" fill="#FFC43E" opacity=".18" />
              <circle r="8" fill="#FFC43E" />
            </g>
          </svg>
          {journey.map((j, i) => (
            <div
              key={j.step}
              data-stop={i}
              className="absolute w-64 -translate-x-1/2"
              style={{ left: `${(points[i].x / 1440) * 100}%`, top: `${(points[i].y / 800) * 100}%` }}
            >
              <span data-pin-dot className={`mx-auto grid size-11 -translate-y-1/2 place-items-center rounded-full ${accentBg[elements[i].accent]} font-mono text-xs font-semibold text-ink ring-8 ring-ink`}>
                0{i + 1}
              </span>
              <div className="text-center">
                <h3 className="display text-3xl">{j.step}</h3>
                <p className="mt-2 text-sm text-bone/65">{j.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile list */}
      <ol className="relative mx-5 mt-12 max-w-7xl space-y-10 border-l border-dashed border-bone/25 pb-24 sm:mx-8 lg:hidden motion-reduce:lg:mx-auto motion-reduce:lg:block">
        {journey.map((j, i) => (
          <li key={j.step} data-reveal className="relative pl-8">
            <span className={`absolute top-1 -left-4 grid size-8 place-items-center rounded-full ${accentBg[elements[i].accent]} font-mono text-[0.65rem] font-semibold text-ink`}>0{i + 1}</span>
            <h3 className="display text-3xl">{j.step}</h3>
            <p className="mt-2 text-bone/70">{j.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
