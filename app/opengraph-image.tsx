import { ImageResponse } from "next/og";

export const alt = "Fourfront: take your story into uncharted territory.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const blocks = [
  { l: 0, t: 0, w: 14, h: 14, c: "#58C3C4", r: "6px 50px 6px 50px" },
  { l: 16.67, t: 0, w: 14, h: 30.66, c: "#FFC43E", r: "6px 6px 6px 50px" },
  { l: 33.33, t: 0, w: 30.67, h: 14, c: "#7F7198", r: "6px 6px 50px 6px" },
  { l: 33.33, t: 16.66, w: 14, h: 14, c: "#F05D5D", r: "6px 6px 50px 6px" },
];

export default async function OG() {
  const fraunces = await loadFraunces();
  const u = 6.2;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0f3a", color: "#f8f6f2", padding: 72 }}>
        <div style={{ display: "flex", position: "relative", width: 64 * u, height: 30.66 * u }}>
          {blocks.map((b, i) => (
            <div key={i} style={{ position: "absolute", left: b.l * u, top: b.t * u, width: b.w * u, height: b.h * u, background: b.c, borderRadius: b.r }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 1.02, letterSpacing: -2, fontFamily: fraunces ? "Fraunces" : "serif", display: "flex", flexDirection: "column" }}>
            <span>Take your story into</span>
            <span style={{ display: "flex", gap: 22 }}>
              <span style={{ color: "#FFC43E" }}>uncharted</span>
              <span>territory.</span>
            </span>
          </div>
          <div style={{ marginTop: 28, fontSize: 26, opacity: 0.7 }}>Fourfront · Film · Motion · Experiential · Creative consulting</div>
        </div>
      </div>
    ),
    { ...size, fonts: fraunces ? [{ name: "Fraunces", data: fraunces, weight: 400 }] : [] },
  );
}

// Google Fonts serves TTF to clients without a modern user agent.
async function loadFraunces() {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@144,400&text=" + encodeURIComponent("Take your story into uncharted territory.")).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}
