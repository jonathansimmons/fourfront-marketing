import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from "./wordmark-paths";

// Geometry of the four-block Fourfront mark (64 × 31 units).
export const MARK_BLOCKS = [
  { key: "teal", x: 0, y: 0, w: 14, h: 14, d: "M14 13.55c0 .25-.2.45-.44.45H4.88C2.19 14 0 11.81 0 9.12V.44C0 .2.2 0 .44 0h8.68C11.81 0 14 2.19 14 4.88v8.67Z" },
  { key: "gold", x: 16.67, y: 0, w: 14, h: 30.66, d: "M30.67.44v29.77c0 .25-.2.45-.44.45h-8.68c-2.69 0-4.88-2.19-4.88-4.88V.44c0-.24.2-.44.44-.44h13.12c.24 0 .44.2.44.44Z" },
  { key: "violet", x: 33.33, y: 0, w: 30.67, h: 14, d: "M64 .44v8.68C64 11.81 61.81 14 59.12 14H33.78a.44.44 0 0 1-.45-.45V.44c0-.24.2-.44.45-.44h29.78c.24 0 .44.2.44.44Z" },
  { key: "coral", x: 33.33, y: 16.66, w: 14, h: 14, d: "M47.34 17.1v8.68c0 2.69-2.19 4.88-4.88 4.88h-8.68a.44.44 0 0 1-.45-.44V17.1c0-.24.19-.43.42-.44h13.14c.25 0 .45.2.45.44Z" },
] as const;

const MARK_FILL = { teal: "#58C3C4", gold: "#FFC43E", violet: "#7F7198", coral: "#F05D5D" } as const;

export function Mark({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 64 31" className={className} aria-hidden="true">
      {MARK_BLOCKS.map((b) => (
        <path key={b.key} d={b.d} fill={mono ? "currentColor" : MARK_FILL[b.key]} />
      ))}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} aria-hidden="true" fill="currentColor">
      {WORDMARK_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Mark className="h-[0.95em] w-auto" />
      <Wordmark className="h-[1em] w-auto" />
      <span className="sr-only">Fourfront</span>
    </span>
  );
}
