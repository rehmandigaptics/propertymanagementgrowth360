"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

export function Accordion({ items, initial = 0 }: { items: Faq[]; initial?: number | null }) {
  const [open, setOpen] = useState<number | null>(initial);
  const id = useId();
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={`relative overflow-hidden rounded-2xl border transition-[border-color,background-color,box-shadow] duration-300 ${
              isOpen
                ? "border-emerald-500/40 bg-gradient-to-b from-emerald-50/80 to-white shadow-[0_24px_44px_-30px_rgba(16,185,129,0.55)]"
                : "border-slate-200 bg-white hover:border-emerald-500/40 hover:shadow-[0_18px_36px_-28px_rgba(11,22,40,0.35)]"
            }`}
          >
            <span className={`absolute inset-y-0 left-0 w-1 origin-top bg-gradient-to-b from-emerald-500 to-teal-300 transition-[scale] duration-300 ${isOpen ? "scale-y-100" : "scale-y-0"}`} aria-hidden />
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:gap-6 sm:px-6 sm:py-5 font-display text-base font-semibold text-navy-900 transition-colors hover:text-emerald-700 sm:text-lg"
              >
                {f.q}
                <span className={`grid size-9 shrink-0 place-items-center rounded-xl ring-1 ring-inset transition-[background-color,color,box-shadow] duration-300 ${isOpen ? "bg-emerald-500 text-navy-950 ring-emerald-500" : "bg-slate-50 text-slate-500 ring-slate-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 group-hover:ring-emerald-500/30"}`}>
                  <Plus className={`size-4 transition-[rotate] duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              inert={!isOpen}
              className={`grid grid-cols-1 transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-base">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
