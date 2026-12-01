"use client";

import { useState } from "react";
import type { ServiceGroup } from "@/data/services";

// Category pills on top, the chosen category's services below. One tap to switch.
export function ServiceMenu({ groups, prefix, from, tbd }: { groups: ServiceGroup[]; prefix: string; from: string; tbd: string }) {
  const [active, setActive] = useState(0);
  const g = groups[active];
  const thumb = g.items.find((s) => s.thumb)?.thumb;

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Service categories" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {groups.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${x.id}`}
            onClick={() => setActive(i)}
            className={`mono flex h-12 shrink-0 items-center gap-2 rounded-full border-[1.5px] px-6 text-[.8rem] transition ${
              i === active ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
            }`}
          >
            {x.title}
            <span className={i === active ? "text-paper/60" : "text-ink-soft"}>{x.items.length}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${g.id}`} aria-labelledby={`tab-${g.id}`} className="mt-10 grid gap-8 md:grid-cols-[24rem_1fr] md:gap-16">
        <div className="hidden md:block">
          {thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={thumb} src={`${prefix}${thumb}`} alt="" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          ) : (
            <div className="aspect-[4/5] w-full rounded-2xl bg-pink-100" />
          )}
        </div>
        <ul className="flex flex-col justify-center gap-10">
          {g.items.map((s) => (
            <li key={s.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6">
              <span className="text-xl font-semibold leading-tight sm:text-2xl">
                {s.name}
                {s.note && <span className="mono ml-2 align-middle text-ink-soft">{s.note}</span>}
              </span>
              <span className="mono whitespace-nowrap">
                {s.price === null ? (
                  <span className="rounded-full border border-dashed border-pink-700 px-3 py-1 text-pink-700">{from} {tbd}</span>
                ) : (
                  `${from} $${s.price}`
                )}
              </span>
              <span className="col-span-2 mt-2 text-base text-ink-soft sm:text-lg">{s.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
