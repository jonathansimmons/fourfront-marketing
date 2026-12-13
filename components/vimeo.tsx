"use client";

import { useState } from "react";

// Lightweight Vimeo embed: loads the player only when asked.
export function Vimeo({ id, hash, title, poster }: { id: string; hash: string; title: string; poster: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
      {on ? (
        <iframe
          src={`https://player.vimeo.com/video/${id}?h=${hash}&autoplay=1&title=0&byline=0&portrait=0&color=FFC43E`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" data-cursor="Play" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full bg-gold text-ink shadow-2xl transition duration-300 group-hover:scale-110 sm:size-24">
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </span>
          <span className="absolute bottom-5 left-6 text-bone">
            <span className="eyebrow text-gold">Watch</span>
            <span className="display mt-1 block text-2xl">{title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
