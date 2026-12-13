// Deterministic topographic contour lines: the edge of the map.

function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function ring(cx: number, cy: number, r: number, waves: { a: number; f: number; p: number }[], k: number) {
  const pts: [number, number][] = [];
  const n = 72;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    let m = 1;
    for (const w of waves) m += w.a * Math.sin(w.f * t + w.p + k * 0.22);
    pts.push([cx + Math.cos(t) * r * m, cy + Math.sin(t) * r * m * 0.82]);
  }
  // Closed Catmull-Rom → cubic Bézier
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

export function Contours({
  className,
  seed = 7,
  peaks = [
    [1180, 220, 22],
    [260, 780, 16],
  ],
}: {
  className?: string;
  seed?: number;
  peaks?: [number, number, number][];
}) {
  const r = rand(seed);
  const paths: { d: string; major: boolean }[] = [];
  for (const [cx, cy, count] of peaks) {
    const waves = Array.from({ length: 4 }, (_, i) => ({ a: 0.05 + r() * 0.07, f: i + 2, p: r() * 6.28 }));
    for (let k = 0; k < count; k++) paths.push({ d: ring(cx, cy, 30 + k * 38, waves, k), major: k % 5 === 4 });
  }
  return (
    <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      {paths.map((p, i) => (
        <path key={i} d={p.d} strokeWidth={p.major ? 1.4 : 0.7} opacity={p.major ? 0.9 : 0.5} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
