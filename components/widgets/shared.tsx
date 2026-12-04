"use client";

import { useRef } from "react";
import { useGsapScope } from "@/lib/gsap";

export function Segmented<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${value === o ? "bg-navy-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export const SampleNote = ({ children = "Illustrative sample data · front-end preview" }: { children?: string }) => (
  <p className="border-t border-slate-100 px-4 py-2 font-mono text-[10px] text-slate-400">{children}</p>
);

export type FlowNode = { t: string; d: string; kind: string };

/** Horizontal (desktop) / vertical (mobile) workflow with connectors that draw on scroll. */
export function FlowStrip({ nodes, name }: { nodes: FlowNode[]; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGsapScope(ref, ({ gsap, reduced }) => {
    if (reduced) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
    gsap.utils.toArray<HTMLElement>("[data-fn]").forEach((n, i) => {
      tl.from(n, { opacity: 0, y: 18, duration: 0.4, ease: "power2.out" }, i * 0.45);
      const line = n.parentElement?.querySelector("[data-fl]");
      if (line) tl.fromTo(line, { "--p": 0 }, { "--p": 1, duration: 0.35 }, i * 0.45 + 0.3);
    });
  });
  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-white/10 bg-navy-950 text-white">
      <p className="border-b border-white/10 px-4 py-3 font-mono text-[11px] text-slate-400">workflow / {name} · simulation</p>
      <ol className="bg-grid-dark flex flex-col p-5 lg:flex-row lg:items-stretch lg:p-8">
        {nodes.map((n, i) => (
          <li key={n.t} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
            <div data-fn className="flex-1 self-stretch rounded-lg border border-emerald-500/30 bg-navy-800 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">{n.kind}</p>
              <p className="mt-2 font-display text-sm font-bold leading-snug">{n.t}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{n.d}</p>
            </div>
            {i < nodes.length - 1 && (
              <span data-fl className="wf-line mx-auto block h-7 w-0.5 shrink-0 lg:h-0.5 lg:w-6" aria-hidden><i /></span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
