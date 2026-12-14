import Link from "next/link";
import Image from "next/image";
import { LoopVideo } from "./loop-video";

type Tile = {
  label: string;
  href: string;
  tint: string;
  style: React.CSSProperties;
  radius: string;
  labelTop?: boolean; // the bottom-left corner is rounded away, so the label sits top-left
  media: { video?: { src: string; poster: string }; image?: { src: string; w: number; h: number }; alt: string };
};

// The Fourfront mark, rebuilt as a window onto the work. Geometry from the 64 × 31 logo.
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const box = (x: number, y: number, w: number, h: number): React.CSSProperties => ({
  left: pct(x, 64),
  top: pct(y, 30.66),
  width: pct(w, 64),
  height: pct(h, 30.66),
});

const tiles: Tile[] = [
  {
    label: "Animation",
    href: "/work/medtronic-walmart",
    tint: "bg-teal",
    style: box(0, 0, 14, 14),
    radius: "4px 34.9% 4px 34.9%",
    labelTop: true,
    media: { video: { src: "/media/work/adeption/loop-map.mp4", poster: "/media/work/adeption/loop-map.jpg" }, alt: "Animated fold-out map from a Medtronic motion package" },
  },
  {
    label: "Film",
    href: "/work/taras-story",
    tint: "bg-gold",
    style: box(16.67, 0, 14, 30.66),
    radius: "4px 4px 4px 34.9% / 4px 4px 4px 15.9%",
    labelTop: true,
    media: { image: { src: "/media/work/taras/portrait.webp", w: 1200, h: 1800 }, alt: "Filming Tara’s Story for Mountain Springs Church" },
  },
  {
    label: "Projection mapping",
    href: "/work/arc-conferences",
    tint: "bg-violet",
    style: box(33.33, 0, 30.67, 14),
    radius: "4px 4px 15.9% 4px / 4px 4px 34.9% 4px",
    media: { video: { src: "/media/work/arc/loop-facade.mp4", poster: "/media/work/arc/loop-facade.jpg" }, alt: "Projection mapping on the ARC Conference venue" },
  },
  {
    label: "Stage & LED",
    href: "/work/arc-conferences",
    tint: "bg-coral",
    style: box(33.33, 16.66, 14, 14),
    radius: "4px 4px 34.9% 4px",
    media: { video: { src: "/media/work/arc/loop-stage.mp4", poster: "/media/work/arc/loop-stage.jpg" }, alt: "LED stage content at ARC Conference" },
  },
];

export function MarkMosaic({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-[64/30.66] ${className}`}>
      {tiles.map((t) => (
        <Link
          key={t.label}
          href={t.href}
          data-cursor="View"
          style={{ ...t.style, borderRadius: t.radius }}
          className="group absolute overflow-hidden bg-ink-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] [transform:translateZ(0)]"
        >
          {t.media.video ? (
            <LoopVideo src={t.media.video.src} poster={t.media.video.poster} label={t.media.alt} className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition duration-700 group-hover:scale-110" />
          ) : (
            <Image
              src={t.media.image!.src}
              alt={t.media.alt}
              width={t.media.image!.w}
              height={t.media.image!.h}
              sizes="(min-width: 1024px) 18vw, 30vw"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
          )}
          <span className={`absolute inset-0 ${t.tint} opacity-40 mix-blend-multiply transition duration-500 group-hover:opacity-0`} />
          <span className={`eyebrow absolute ${t.labelTop ? "top-2" : "bottom-2"} left-2 hidden rounded-full bg-ink/70 px-2.5 py-1 text-[0.6rem] text-bone backdrop-blur sm:block`}>
            {t.label}
          </span>
        </Link>
      ))}
    </div>
  );
}
