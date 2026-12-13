"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const MOTION = "(prefers-reduced-motion: no-preference)";

/** Media that opens from an inset frame to full-bleed as it scrolls into view. */
export function ExpandMedia({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const inner = ref.current!.firstElementChild;
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 15%", scrub: 1 } });
        tl.fromTo(ref.current, { clipPath: "inset(6% 14% 0% 14% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.out" }, 0);
        if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, ease: "power2.out" }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="h-full w-full will-change-transform">{children}</div>
    </div>
  );
}

/** Vertical drift at a given speed (negative = slower than scroll). */
export function Parallax({ children, speed = 0.15, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 768px) and ${MOTION}`, () => {
        gsap.fromTo(ref.current, { yPercent: speed * 100 }, { yPercent: -speed * 100, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Counts the number inside a value like "−25%", "2 hrs" or "10" when it scrolls into view. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = value.match(/^(\D*?)(\d+)(.*)$/);
  useGSAP(
    () => {
      if (!m) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const n = { v: 0 };
        const end = Number(m[2]);
        ref.current!.textContent = `${m[1]}0${m[3]}`;
        gsap.to(n, {
          v: end,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          onUpdate: () => {
            ref.current!.textContent = `${m[1]}${Math.round(n.v)}${m[3]}`;
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

/** Words brighten as the reader scrolls through them. */
export function ScrubText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const split = SplitText.create(ref.current!, { type: "words" });
        gsap.fromTo(split.words, { opacity: 0.18 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 50%", scrub: true } });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
