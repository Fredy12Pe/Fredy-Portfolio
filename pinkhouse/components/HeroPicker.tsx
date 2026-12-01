"use client";

import { useEffect, useState } from "react";

const CYCLE_MS = 4000;
import type { Photo } from "@/data/gallery";

// The big photo card plus the thumbnail strip under the headline. Tapping a thumb swaps the set.
export function HeroCard({ sets, index, prefix }: { sets: Photo[]; index: number; prefix: string }) {
  const s = sets[index];
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-pink-100 sm:aspect-[5/4] lg:aspect-[4/5]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={s.src} src={`${prefix}${s.src}`} alt={s.alt} className="hero-fade h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
      <p className="absolute bottom-4 left-5 text-2xl font-semibold leading-none text-white sm:text-3xl">{s.name}</p>
    </div>
  );
}

export function Hero({
  sets, prefix, children,
}: {
  sets: Photo[];
  prefix: string;
  children: React.ReactNode;
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Math.min(sets.length, 6);

  // Steps through the sets on its own; holds while hovered or focused, and for reduced motion.
  // Depending on `i` restarts the timer after a manual pick, so it never jumps right after a tap.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % count), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [i, paused, count]);
  return (
    <div
      className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <HeroCard sets={sets} index={i} prefix={prefix} />
      <div className="flex min-w-0 flex-col justify-center">
        {children}
        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 pt-1 sm:mx-0 sm:px-0" role="group" aria-label="Recent sets">
          {sets.slice(0, count).map((s, n) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setI(n)}
              aria-pressed={i === n}
              aria-label={`Show ${s.name}`}
              className={`relative ml-0.5 h-20 w-16 shrink-0 overflow-hidden rounded-lg ring-offset-2 ring-offset-paper transition ${i === n ? "ring-2 ring-pink-700" : "opacity-75 hover:opacity-100"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${prefix}${s.src}`} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
