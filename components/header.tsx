"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex items-center justify-between rounded-2xl border px-4 text-bone transition-all duration-500 ease-out sm:px-6 ${
          scrolled || open
            ? "max-w-5xl border-white/15 bg-ink-2/90 py-2 shadow-[0_18px_50px_-12px_rgba(5,8,40,.65)] ring-1 ring-black/20 backdrop-blur-xl backdrop-saturate-150"
            : "max-w-7xl border-transparent bg-transparent py-3"
        }`}
      >
        <Link href="/" className="relative z-10 text-[1.35rem] sm:text-[1.5rem]" aria-label="Fourfront home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className="rounded-full px-4 py-2 text-sm text-bone/75 transition hover:bg-white/5 hover:text-bone aria-[current=page]:text-gold"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-bone sm:inline-flex"
          >
            Start a project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="relative z-10 grid size-11 place-items-center rounded-full md:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className={`absolute h-0.5 w-5 bg-current transition ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-0.5 w-5 bg-current transition ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-0 -z-10 flex flex-col justify-between bg-ink px-6 pt-28 pb-10 text-bone transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              className={`display border-b border-white/10 py-4 text-4xl transition duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="rounded-full bg-gold py-4 text-center text-lg font-semibold text-ink">
          Start a project
        </Link>
      </div>
    </header>
  );
}
