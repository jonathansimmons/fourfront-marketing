import Image from "next/image";
import type { Media as MediaT } from "@/lib/content";
import { LoopVideo } from "./loop-video";

export function Media({
  media,
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  media: MediaT;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (media.kind === "video") {
    return <LoopVideo src={media.src} poster={media.poster} label={media.alt} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.w}
      height={media.h}
      sizes={sizes}
      priority={priority}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
