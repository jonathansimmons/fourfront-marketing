"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import type { Practice } from "@/lib/content";
import { Media } from "./media";
import { accentBg } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// A sticky screen that wipes to each service's footage as you read it.
export function ServiceScroller({ practice, index }: { practice: Practice; index: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-service]").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (st) => st.isActive && setActive(i) });
      });
    },
    { scope: root },
  );

  const s = practice.services[active];
  return (
    <div ref={root} className="mt-16 grid gap-10 lg:grid-cols-12">
      <div className="hidden lg:col-span-5 lg:block">
        <div className={`sticky top-28 aspect-[4/5] max-h-[72vh] w-full overflow-hidden bg-ink ${index ? "leaf-r" : "leaf"}`}>
          {practice.services.map((x, i) => (
            <div
              key={x.slug}
              className="absolute inset-0 transition-[clip-path] duration-[1100ms] ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", zIndex: i }}
            >
              <Media media={x.media} decorative sizes="40vw" className={`transition-transform duration-[1400ms] ${i === active ? "scale-100" : "scale-110"}`} />
            </div>
          ))}
          <div className={`absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent p-6 pt-24 text-bone ${index ? "" : "ps-[max(1.5rem,calc(var(--leaf)*.5))]"}`}>
            <div>
              <p className="eyebrow text-bone/60">
                {index + 1}.{active + 1} / {index + 1}.{practice.services.length}
              </p>
              <p key={s.slug} className="display mt-1 animate-[fadeup_.7s_cubic-bezier(.16,1,.3,1)] text-3xl">
                {s.name}
              </p>
            </div>
            <span className={`size-4 rounded-[3px_3px_3px_9px] ${accentBg[practice.accent]}`} />
          </div>
        </div>
      </div>

      <div className="divide-y divide-ink/15 border-y border-ink/15 lg:col-span-7">
        {practice.services.map((x, i) => (
          <article
            key={x.slug}
            id={x.slug}
            data-service
            className={`scroll-mt-28 py-12 transition-opacity duration-500 lg:min-h-[62vh] lg:py-16 ${i === active ? "lg:opacity-100" : "lg:opacity-35"}`}
          >
            <div className="mb-6 aspect-video overflow-hidden rounded-2xl bg-ink lg:hidden">
              <Media media={x.media} sizes="100vw" />
            </div>
            <span className="eyebrow text-ink/50">
              {index + 1}.{i + 1}
            </span>
            <h3 className="display mt-2 text-4xl sm:text-5xl">{x.name}</h3>
            <p className="display mt-4 text-xl text-ink/85 italic sm:text-2xl">{x.summary}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">{x.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {x.deliverables.map((d) => (
                <li key={d} className="rounded-full border border-ink/15 bg-bone/60 px-3 py-1.5 text-sm text-ink/75">
                  {d}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
