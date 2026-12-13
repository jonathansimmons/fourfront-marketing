"use client";

import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const colors = ["bg-teal", "bg-gold", "bg-violet", "bg-coral"];

// Four-block wipe between routes: cover, navigate, reveal.
export function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (e: MouseEvent) => {
      if (reduced || busy.current || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      busy.current = true;
      const bars = root.current!.children;
      gsap.set(root.current, { autoAlpha: 1 });
      gsap.fromTo(
        bars,
        { scaleY: 0, transformOrigin: "50% 100%" },
        {
          scaleY: 1,
          duration: 0.55,
          ease: "expo.inOut",
          stagger: 0.06,
          onComplete: () => router.push(url.pathname + url.search + url.hash),
        },
      );
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!busy.current) return;
    const bars = root.current!.children;
    gsap.to(bars, {
      scaleY: 0,
      transformOrigin: "50% 0%",
      duration: 0.7,
      ease: "expo.inOut",
      stagger: 0.06,
      delay: 0.1,
      onComplete: () => {
        gsap.set(root.current, { autoAlpha: 0 });
        busy.current = false;
      },
    });
  }, [pathname]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[80] grid grid-cols-4 opacity-0">
      {colors.map((c) => (
        <div key={c} className={`${c} h-full w-full origin-bottom scale-y-0`} />
      ))}
    </div>
  );
}
