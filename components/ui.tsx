import Link from "next/link";
import type { Accent } from "@/lib/content";
import { Contours } from "./contours";

export const accentBg: Record<Accent, string> = { teal: "bg-teal", gold: "bg-gold", violet: "bg-violet", coral: "bg-coral" };
export const accentText: Record<Accent, string> = { teal: "text-teal", gold: "text-gold", violet: "text-violet", coral: "text-coral" };

export function Button({ href, children, variant = "gold", className = "" }: { href: string; children: React.ReactNode; variant?: "gold" | "ghost" | "ink"; className?: string }) {
  const styles = {
    gold: "bg-gold text-ink hover:bg-bone",
    ghost: "border border-current/25 hover:border-current hover:bg-current/5",
    ink: "bg-ink text-bone hover:bg-navy",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition ${styles} ${className}`}>
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}

/** Masked line-by-line headline reveal. */
export function Lines({ lines, as: Tag = "h1", className = "", delay = 0 }: { lines: React.ReactNode[]; as?: "h1" | "h2" | "p"; className?: string; delay?: number }) {
  return (
    <Tag data-reveal className={className} style={{ opacity: 1, transform: "none", clipPath: "none" }}>
      {lines.map((l, i) => (
        <span key={i} className="mask-line">
          <span style={{ ["--d" as string]: `${delay + i * 110}ms` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode[]; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="grain relative overflow-hidden bg-ink pt-40 pb-20 text-bone sm:pt-48 sm:pb-28">
      <Contours className="absolute inset-0 h-full w-full text-teal/25" seed={11} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
        <Lines lines={title} className="display mt-6 max-w-5xl text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.95]" />
        {intro && (
          <p data-reveal style={{ ["--d" as string]: "350ms" }} className="mt-8 max-w-2xl text-lg text-bone/75 sm:text-xl">
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro, className = "" }: { eyebrow: string; title: React.ReactNode; intro?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Eyebrow className="opacity-70">{eyebrow}</Eyebrow>
      <h2 data-reveal className="display mt-5 text-[clamp(2.2rem,5vw,4rem)] leading-[1]">
        {title}
      </h2>
      {intro && (
        <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-6 text-lg opacity-75">
          {intro}
        </p>
      )}
    </div>
  );
}
