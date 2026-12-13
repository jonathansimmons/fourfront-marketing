"use client";

import { useEffect, useRef, useState } from "react";

// A projector-light follower. Elements opt in to a label with data-cursor="Play".
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    setOn(true);
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(t ? t.getAttribute("data-cursor") : null);
    };
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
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
    <div ref={ref} aria-hidden="true" className={`pointer-events-none fixed top-0 left-0 z-[70] mix-blend-difference ${on ? "" : "hidden"}`}>
      <div
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bone text-ink transition-[width,height] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
          label ? "size-24" : "size-3"
        }`}
      >
        <span className={`eyebrow text-[0.62rem] font-semibold transition-opacity duration-300 ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </div>
    </div>
  );
}
