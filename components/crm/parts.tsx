import type { ReactNode } from "react";

const AV = ["bg-emerald-100 text-emerald-800", "bg-sky-100 text-sky-800", "bg-amber-100 text-amber-800", "bg-violet-100 text-violet-800", "bg-rose-100 text-rose-800"];

export function Avatar({ name, i = 0, size = "size-7" }: { name: string; i?: number; size?: string }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-full text-[10px] font-bold ${AV[i % AV.length]}`} aria-hidden>
      {initials}
    </span>
  );
}

const TONES = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  blue: "bg-sky-50 text-sky-700 ring-sky-600/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/20",
  red: "bg-rose-50 text-rose-700 ring-rose-600/20",
};
export function Chip({ children, tone = "slate" }: { children: ReactNode; tone?: keyof typeof TONES }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${TONES[tone]}`}>
      {children}
    </span>
  );
}

export function Spark({ data, color = "#10b981", className = "h-8 w-full" }: { data: number[]; color?: string; className?: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 24}`);
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={className} aria-hidden>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

/** App window chrome used for every dashboard mockup. */
export function WindowFrame({
  children,
  title,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  title: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] ${
        tone === "dark" ? "border-white/10 bg-navy-800" : "border-slate-200 bg-white"
      } ${className}`}
    >
      <div className={`flex items-center gap-3 border-b px-4 py-2.5 ${tone === "dark" ? "border-white/10 bg-navy-900" : "border-slate-200 bg-slate-50"}`}>
        <span className="flex gap-1.5" aria-hidden>
          <i className="size-2.5 rounded-full bg-rose-400/80" />
          <i className="size-2.5 rounded-full bg-amber-400/80" />
          <i className="size-2.5 rounded-full bg-emerald-400/80" />
        </span>
        <span className={`truncate font-mono text-[11px] ${tone === "dark" ? "text-slate-400" : "text-slate-500"}`}>{title}</span>
      </div>
      {children}
    </div>
  );
}

export const LEADS = [
  { name: "Marcus Whitfield", prop: "14-unit duplex portfolio", src: "Google Ads", stage: "New", value: "$38k/yr", tone: "blue" as const, t: "2m ago" },
  { name: "Priya Raman", prop: "Single-family · 3 homes", src: "Website form", stage: "Contacted", value: "$12k/yr", tone: "amber" as const, t: "14m ago" },
  { name: "Callum Brooks", prop: "Mixed-use building", src: "Meta Ads", stage: "Tour booked", value: "$52k/yr", tone: "green" as const, t: "41m ago" },
  { name: "Elena Vasquez", prop: "22-unit multifamily", src: "Referral", stage: "Proposal", value: "$74k/yr", tone: "violet" as const, t: "1h ago" },
  { name: "Tom Okafor", prop: "Short-term rentals · 6", src: "Missed call", stage: "New", value: "$21k/yr", tone: "blue" as const, t: "2h ago" },
  { name: "Hannah Lindqvist", prop: "HOA · 120 homes", src: "Organic search", stage: "Contacted", value: "$96k/yr", tone: "amber" as const, t: "3h ago" },
];
