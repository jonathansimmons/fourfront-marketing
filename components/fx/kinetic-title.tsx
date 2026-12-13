"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { Fragment, useRef } from "react";

gsap.registerPlugin(SplitText, useGSAP);

/** Letters rise in on load, then swell toward the pointer (Fraunces variable axes). */
export function KineticTitle({ lines, as: Tag = "h1", className = "", delay = 0 }: { lines: React.ReactNode[]; as?: "h1" | "h2" | "p"; className?: string; delay?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, { type: "lines,words,chars", mask: "lines", charsClass: "ch" });
        el.querySelectorAll<HTMLElement>("em .ch").forEach((c, i) => c.style.setProperty("--i", String(i)));
        gsap.set(el, { autoAlpha: 1 });
        gsap.from(split.chars, { yPercent: 120, rotate: 5, duration: 1.4, ease: "expo.out", stagger: 0.02, delay: 0.1 + delay / 1000 });

        const chars = (split.chars as HTMLElement[]).filter((c) => !c.closest("em"));
        if (!matchMedia("(pointer: fine)").matches) return () => split.revert();
        const st = chars.map(() => ({ w: 400, s: 50 }));
        let px = -9999, py = -9999, raf = 0;
        const move = (e: PointerEvent) => {
          px = e.clientX;
          py = e.clientY;
        };
        const tick = () => {
          const r0 = el.getBoundingClientRect();
          if (r0.bottom > 0 && r0.top < innerHeight) {
            chars.forEach((c, i) => {
              const r = c.getBoundingClientRect();
              const f = Math.max(0, 1 - Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py) / 240);
              st[i].w += (300 + f * 600 - st[i].w) * 0.12;
              st[i].s += (50 + f * 50 - st[i].s) * 0.12;
              c.style.fontVariationSettings = `"wght" ${st[i].w | 0}, "SOFT" ${st[i].s | 0}, "WONK" ${f > 0.5 ? 1 : 0}`;
            });
          }
          raf = requestAnimationFrame(tick);
        };
        addEventListener("pointermove", move, { passive: true });
        raf = requestAnimationFrame(tick);
        return () => {
          removeEventListener("pointermove", move);
          cancelAnimationFrame(raf);
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-hero-title className={`[font-kerning:none] ${className}`}>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </Tag>
  );
}
