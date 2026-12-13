"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { site } from "@/lib/content";
import { Terrain } from "../fx/terrain";
import { MarkMosaic } from "../mark-mosaic";
import { Button, Eyebrow } from "../ui";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Offset of el within ancestor, ignoring transforms. */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0, y = 0, n: HTMLElement | null = el;
  while (n && n !== ancestor) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const h1 = el.querySelector<HTMLElement>("h1")!;
      const mosaic = el.querySelector<HTMLElement>("[data-mosaic]")!;
      const copy = el.querySelectorAll("[data-copy]");
      const caption = el.querySelector("[data-caption]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(h1, { type: "lines,words,chars", mask: "lines", charsClass: "ch" });
        h1.querySelectorAll<HTMLElement>("em .ch").forEach((c, i) => c.style.setProperty("--i", String(i)));
        gsap.set(h1, { autoAlpha: 1 });
        gsap.from(split.chars, { yPercent: 120, rotate: 6, duration: 1.5, ease: "expo.out", stagger: 0.022, delay: 0.15 });
        gsap.from(copy, { autoAlpha: 0, y: 30, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.7 });
        gsap.from(mosaic.children, { scale: 0.4, autoAlpha: 0, duration: 1.4, ease: "expo.out", stagger: 0.09, delay: 0.55, transformOrigin: "50% 50%" });

        // Variable-font response: letters swell toward the pointer.
        const chars = (split.chars as HTMLElement[]).filter((c) => !c.closest("em"));
        const state = chars.map(() => ({ w: 400, s: 50 }));
        let px = -9999, py = -9999, raf = 0;
        const onMove = (e: PointerEvent) => {
          px = e.clientX;
          py = e.clientY;
        };
        const tick = () => {
          chars.forEach((c, i) => {
            const r = c.getBoundingClientRect();
            const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py);
            const f = Math.max(0, 1 - d / 260);
            const st = state[i];
            st.w += (300 + f * 600 - st.w) * 0.12;
            st.s += (50 + f * 50 - st.s) * 0.12;
            c.style.fontVariationSettings = `"wght" ${st.w.toFixed(0)}, "SOFT" ${st.s.toFixed(0)}, "WONK" ${f > 0.5 ? 1 : 0}`;
          });
          raf = requestAnimationFrame(tick);
        };
        if (matchMedia("(pointer: fine)").matches) {
          addEventListener("pointermove", onMove, { passive: true });
          raf = requestAnimationFrame(tick);
        }
        return () => {
          removeEventListener("pointermove", onMove);
          cancelAnimationFrame(raf);
          split.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(h1, { autoAlpha: 1 });
      });

      // Scroll: the mark grows into a full-screen, four-panel reel.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const fit = () => {
          const o = offsetWithin(mosaic, el);
          const s = Math.min((innerWidth * 0.94) / o.w, (innerHeight * 0.8) / o.h);
          return { s, x: innerWidth / 2 - (o.x + o.w / 2), y: innerHeight / 2 - (o.y + o.h / 2) - innerHeight * 0.02 };
        };
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=160%", scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
        });
        tl.to(copy, { y: -80, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 0)
          .to(h1, { yPercent: -40, autoAlpha: 0, filter: "blur(10px)", duration: 0.45, ease: "power2.in" }, 0)
          .to(mosaic, { x: () => fit().x, y: () => fit().y, scale: () => fit().s, duration: 1 }, 0.05)
          .fromTo(caption, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.8)
          .to({}, { duration: 0.35 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-ink text-bone">
      <Terrain className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pt-32 pb-12 sm:px-8 sm:pb-16">
        <div data-copy>
          <Eyebrow className="text-gold">
            Creative studio<span className="hidden sm:inline"> · {site.locations.join(" ⇄ ")}</span>
          </Eyebrow>
        </div>
        <h1 data-hero-title className="display mt-6 text-[clamp(3.2rem,10.5vw,10rem)] leading-[0.9] tracking-[-0.035em] [font-kerning:none]">
          Take your story
          <br />
          into <em className="uncharted text-gold italic">uncharted</em>
          <br />
          territory.
        </h1>
        <div className="mt-12 grid items-end gap-10 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-copy>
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
          <div className="relative z-10 lg:col-span-7 lg:-mt-44 lg:pl-6 xl:-mt-56">
            <div data-mosaic className="will-change-transform">
              <MarkMosaic />
            </div>
          </div>
        </div>
      </div>
      <p data-caption className="eyebrow pointer-events-none invisible absolute inset-x-0 bottom-6 z-20 hidden text-center text-bone/80 lg:block">
        Film · Animation · Projection mapping · Stage &amp; LED. <span className="text-gold">This is what we make.</span>
      </p>
    </section>
  );
}
