"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Terrain } from "./fx/terrain";
import { Eyebrow, Lines } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// "There is no box": a wireframe cube that unfolds flat into a map as you scroll.
// Faces hinge off the front face; folded angles are the cube, zero is the open net.
const faces = [
  { key: "top", cls: "left-0 -top-full origin-bottom", fold: { rotateX: 90 }, tint: "bg-teal/15 border-teal" },
  { key: "bottom", cls: "left-0 top-full origin-top", fold: { rotateX: -90 }, tint: "bg-coral/15 border-coral" },
  { key: "left", cls: "-left-full top-0 origin-right", fold: { rotateY: -90 }, tint: "bg-violet/15 border-violet" },
  { key: "right", cls: "left-full top-0 origin-left", fold: { rotateY: 90 }, tint: "bg-gold/15 border-gold" },
];

export function UnboxHero({ intro }: { intro: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const cube = q("[data-cube]")[0];
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const folded = () => {
          faces.forEach((f) => gsap.set(q(`[data-face=${f.key}]`), f.fold));
          gsap.set(q("[data-face=back]"), { rotateX: 90 });
        };
        folded();
        const spin = gsap.fromTo(cube, { rotateY: -30 }, { rotateY: 330, duration: 22, ease: "none", repeat: -1 });
        gsap.set(cube, { rotateX: -22 });

        const build = (tl: gsap.core.Timeline) =>
          tl
            .to(cube, { rotateX: 0, rotateY: 0, scale: 0.9, duration: 1, ease: "power3.inOut" }, 0)
            .to(q("[data-face]"), { rotateX: 0, rotateY: 0, duration: 1, stagger: 0.08, ease: "power3.inOut" }, 0.25)
            .to(q("[data-net-label]"), { autoAlpha: 1, duration: 0.4 }, 1);

        if (matchMedia("(min-width: 1024px)").matches) {
          build(
            gsap.timeline({
              scrollTrigger: {
                trigger: root.current,
                start: "top top",
                end: "+=110%",
                pin: true,
                scrub: 1,
                onUpdate: (st) => (st.progress > 0.01 ? spin.pause() : spin.play()),
              },
            }),
          );
        } else {
          // No pin on small screens: fold and unfold on a loop.
          spin.pause();
          build(gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 1.4, delay: 1 }));
        }
        return () => spin.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-ink text-bone lg:h-[100svh]">
      <Terrain className="absolute inset-0 h-full w-full" seed={53} />
      <div className="relative mx-auto grid h-full max-w-7xl items-center gap-10 px-5 pt-36 pb-20 sm:px-8 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-6">
          <Eyebrow className="text-gold">The studio</Eyebrow>
          <Lines lines={["There is", <em key="a" className="uncharted text-gold italic">no box.</em>]} className="display mt-6 text-[clamp(3.2rem,9vw,8rem)] leading-[0.92] tracking-[-0.03em]" />
          <p data-reveal style={{ ["--d" as string]: "350ms" }} className="mt-8 max-w-lg text-lg text-bone/75 sm:text-xl">
            {intro}
          </p>
        </div>
        <div className="grid h-[22rem] place-items-center [perspective:1400px] sm:h-[28rem] lg:col-span-6 lg:h-auto">
          <div data-cube className="relative size-28 [transform-style:preserve-3d] sm:size-36 lg:size-44">
            <div data-face="front" className="absolute inset-0 rounded-md border-2 border-bone/70 bg-bone/5" />
            {faces.map((f) => (
              <div key={f.key} data-face={f.key} className={`absolute size-full rounded-md border-2 [transform-style:preserve-3d] ${f.cls} ${f.tint}`}>
                {f.key === "top" && <div data-face="back" className="absolute -top-full left-0 size-full origin-bottom rounded-md border-2 border-bone/40 bg-bone/5" />}
              </div>
            ))}
            <span data-net-label className="eyebrow invisible absolute inset-0 grid place-items-center text-center text-[0.6rem] text-bone/80 opacity-0">
              Boundless
              <br />
              potential
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
