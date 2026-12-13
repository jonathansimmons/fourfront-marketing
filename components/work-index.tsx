"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { work } from "@/lib/content";
import { Media } from "./media";
import { accentBg, accentText } from "./ui";

// A typographic index; the hovered project's footage follows the pointer.
export function WorkIndex() {
  const preview = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      const vx = tx - x;
      x += vx * 0.12;
      y += (ty - y) * 0.12;
      if (preview.current) preview.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${Math.max(-10, Math.min(10, vx * 0.04))}deg)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Desktop index */}
      <ol className="hidden border-t border-white/10 lg:block" onMouseLeave={() => setHover(null)}>
        {work.map((w, i) => (
          <li key={w.slug} onMouseEnter={() => setHover(i)}>
            <Link
              href={`/work/${w.slug}`}
              data-cursor="View"
              className={`group grid grid-cols-12 items-baseline gap-6 border-b border-white/10 py-10 transition-opacity duration-500 ${hover !== null && hover !== i ? "opacity-30" : ""}`}
            >
              <span className="col-span-1 font-mono text-sm text-bone/40">0{i + 1}</span>
              <span className="col-span-6">
                <span className="display block text-[clamp(2.5rem,5vw,4.8rem)] leading-none transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-6 group-hover:italic">
                  {w.title}
                </span>
              </span>
              <span className="col-span-3 text-sm text-bone/60">
                {w.client}
                <br />
                {w.disciplines.slice(0, 3).join(" · ")}
              </span>
              <span className={`display col-span-2 text-right text-4xl ${accentText[w.accent]}`}>{w.stat.value}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={preview} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block">
        <div className={`leaf relative aspect-[16/10] w-[30vw] overflow-hidden bg-ink-2 shadow-2xl transition-[opacity,scale] duration-500 ${hover === null ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}>
          {work.map((w, i) => (
            <div key={w.slug} className={`absolute inset-0 transition-opacity duration-500 ${hover === i ? "opacity-100" : "opacity-0"}`}>
              <Media media={w.cover} sizes="30vw" />
            </div>
          ))}
          {hover !== null && <span className={`absolute top-3 left-3 size-3 rounded-[2px_2px_2px_7px] ${accentBg[work[hover].accent]}`} />}
        </div>
      </div>

      {/* Mobile cards */}
      <div className="grid gap-16 lg:hidden">
        {work.map((w, i) => (
          <Link key={w.slug} href={`/work/${w.slug}`} className="group" data-reveal>
            <div className={`relative aspect-[4/3] overflow-hidden bg-ink-2 ${i % 2 ? "leaf-r" : "leaf"}`}>
              <Media media={w.cover} sizes="100vw" />
            </div>
            <p className="eyebrow mt-5 text-bone/50">
              {w.client} · {w.years}
            </p>
            <h2 className="display mt-2 text-3xl">{w.title}</h2>
            <p className="mt-2 text-bone/70">{w.summary}</p>
            <p className={`display mt-4 text-4xl ${accentText[w.accent]}`}>{w.stat.value}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
