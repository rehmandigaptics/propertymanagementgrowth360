"use client";

import { useState } from "react";
import { CalendarDays, Check } from "lucide-react";
import { WindowFrame, Chip, Avatar } from "@/components/crm/parts";
import { Segmented, SampleNote } from "./shared";

/* Residential: stage-by-stage owner pipeline */
const R_STAGES = {
  Inquiry: { auto: "Instant text + email with a booking link", cards: [["Priya Raman", "3 single-family homes"], ["Dana Ruiz", "Townhome, relocating"]] },
  "Rental analysis": { auto: "Reminder 24h and 1h before the visit", cards: [["Marcus Lee", "Duplex"], ["Ana Fofana", "Condo"]] },
  Proposal: { auto: "Follow-up sequence until opened or replied", cards: [["Wei Chen", "4 homes"]] },
  Onboarding: { auto: "Agreement, W-9, keys and inspection checklist", cards: [["Sam Ortiz", "Single-family"]] },
};
export function OwnerPipeline() {
  const [s, setS] = useState<keyof typeof R_STAGES>("Inquiry");
  const d = R_STAGES[s];
  return (
    <WindowFrame title="pipeline / residential-owners" className="text-navy-900">
      <div className="p-5">
        <Segmented label="Pipeline stage" options={Object.keys(R_STAGES) as (keyof typeof R_STAGES)[]} value={s} onChange={setS} />
        <ul className="mt-4 min-h-[110px] space-y-2">
          {d.cards.map(([n, p], i) => <li key={n} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"><Avatar name={n} i={i} size="size-8" /><span className="mr-auto"><span className="block text-sm font-bold">{n}</span><span className="text-xs text-slate-500">{p}</span></span><Chip tone="green">{s}</Chip></li>)}
        </ul>
        <p className="mt-3 rounded-lg bg-navy-900 p-3 text-xs text-white"><b className="text-emerald-400">Automation: </b>{d.auto}</p>
      </div>
      <SampleNote />
    </WindowFrame>
  );
}

/* Commercial: opportunity table with decision makers */
const DEALS = [
  { n: "Riverside Office Park", type: "Office · 3 bldgs", stage: "Site tour", people: ["Asset manager", "Ownership partner"], next: "Send operating plan after tour" },
  { n: "Northgate Retail Center", type: "Retail strip", stage: "Proposal", people: ["Owner", "CFO", "Leasing broker"], next: "Fee proposal follow-up on Friday" },
  { n: "Eastline Logistics", type: "Industrial", stage: "Discovery", people: ["Facilities director"], next: "Collect current service contracts" },
];
export function DealTracker() {
  const [i, setI] = useState(1);
  const d = DEALS[i];
  return (
    <WindowFrame title="opportunities / commercial" className="text-navy-900">
      <ul className="divide-y divide-slate-100">
        {DEALS.map((x, k) => (
          <li key={x.n}><button type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left ${i === k ? "bg-emerald-50" : "hover:bg-slate-50"}`}><span><span className="block text-sm font-bold">{x.n}</span><span className="text-xs text-slate-500">{x.type}</span></span><Chip tone="blue">{x.stage}</Chip></button></li>
        ))}
      </ul>
      <div className="border-t border-slate-200 bg-slate-50 p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Decision makers</p>
        <div className="mt-2 flex flex-wrap gap-2">{d.people.map((p, k) => <span key={p} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 text-xs"><Avatar name={p} i={k} size="size-6" />{p}</span>)}</div>
        <p className="mt-3 text-xs"><b>Next step:</b> {d.next}</p>
      </div>
      <SampleNote>Fictional properties for illustration</SampleNote>
    </WindowFrame>
  );
}

/* Multifamily: portfolio size → recommended setup */
export function PortfolioPlanner() {
  const [units, setUnits] = useState(120);
  const tier = units < 100 ? "Focused" : units < 400 ? "Team" : "Portfolio";
  const setup = {
    Focused: ["One owner pipeline", "Shared team inbox", "Booking calendar", "Core follow-ups"],
    Team: ["Owner + developer pipelines", "Lead routing by area", "Missed call text back", "Monthly owner reporting"],
    Portfolio: ["Multi-region pipelines", "Role-based permissions", "n8n data sync with your PM software", "Executive dashboards"],
  }[tier];
  return (
    <WindowFrame title="planner / multifamily-setup" className="text-navy-900">
      <div className="p-5">
        <label htmlFor="units" className="flex items-end justify-between text-sm font-semibold">Units in target portfolios<span className="font-display text-3xl font-bold text-emerald-600">{units}</span></label>
        <input id="units" type="range" min={20} max={1000} step={20} value={units} onChange={(e) => setUnits(Number(e.target.value))} className="mt-3 w-full accent-emerald-500" />
        <div className="mt-5 rounded-lg bg-navy-900 p-4 text-white">
          <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">{tier} configuration</p>
          <ul className="mt-3 space-y-2">{setup.map((s) => <li key={s} className="flex gap-2 text-sm"><Check className="size-4 shrink-0 text-emerald-400" />{s}</li>)}</ul>
        </div>
      </div>
      <SampleNote>A starting point for discussion, not a quote</SampleNote>
    </WindowFrame>
  );
}

/* HOA: board cycle calendar */
const MONTHS: [string, string, string][] = [
  ["Jan", "Annual meeting prep", "Reminder sequence to board contacts"],
  ["Mar", "Management bids open", "Pipeline stage: bid requested"],
  ["May", "Board presentations", "Calendar invites + agenda email"],
  ["Jul", "Vendor contract review", "Tasks created for renewals"],
  ["Sep", "Budget season", "Proposal follow-ups before votes"],
  ["Nov", "Renewal decisions", "90/60/30-day renewal alerts"],
];
export function BoardCalendar() {
  const [i, setI] = useState(1);
  return (
    <WindowFrame title="calendar / board-cycle" className="text-navy-900">
      <div className="grid grid-cols-3 gap-px bg-slate-200">
        {MONTHS.map(([m, e], k) => (
          <button key={m} type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`min-h-24 p-3 text-left transition-colors ${i === k ? "bg-navy-900 text-white" : "bg-white hover:bg-emerald-50"}`}>
            <span className="font-mono text-[11px] uppercase text-emerald-500">{m}</span><span className="mt-1 block text-xs font-semibold leading-snug">{e}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3 p-4"><CalendarDays className="size-5 text-emerald-600" /><p className="text-sm"><b>{MONTHS[i][1]}:</b> {MONTHS[i][2]}</p></div>
      <SampleNote>Example annual cycle — each association differs</SampleNote>
    </WindowFrame>
  );
}

/* Vacation rentals: season-aware campaigns */
const SEASONS = {
  "Pre-season": { focus: "Sign new owners before bookings open", items: ["“Get booked before summer” landing page", "Search ads for second-home owners", "Onboarding checklist: photos, linens, access"], level: [2, 3, 5, 8, 9, 6] },
  "Peak season": { focus: "Respond fast and collect reviews", items: ["Missed call text back for owners and guests", "Post-stay review requests", "Owner updates automated"], level: [8, 9, 10, 10, 8, 7] },
  "Off-season": { focus: "Retain owners and plan upgrades", items: ["Annual owner recap emails", "Referral requests", "Re-engage cold leads"], level: [5, 4, 3, 2, 3, 4] },
};
export function SeasonPlanner() {
  const [s, setS] = useState<keyof typeof SEASONS>("Pre-season");
  const d = SEASONS[s];
  return (
    <WindowFrame title="campaigns / seasonal-plan" className="text-navy-900">
      <div className="p-5">
        <Segmented label="Season" options={Object.keys(SEASONS) as (keyof typeof SEASONS)[]} value={s} onChange={setS} />
        <figure className="mt-4 rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4">
          <figcaption className="flex items-center justify-between gap-3 text-[11px] font-semibold text-slate-500">
            <span className="text-navy-900">Outreach intensity</span>
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-emerald-300" />Steady</span>
              <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-emerald-600" />Busiest</span>
            </span>
          </figcaption>
          <div className="relative mt-3 h-28" role="img" aria-label={`Relative outreach intensity, ${s.toLowerCase()}: highest in step ${d.level.indexOf(Math.max(...d.level)) + 1} of ${d.level.length}`}>
            <div className="absolute inset-0 flex flex-col justify-between" aria-hidden>
              {[0, 1, 2, 3].map((n) => <span key={n} className={`border-t ${n === 3 ? "border-slate-300" : "border-dashed border-slate-200"}`} />)}
            </div>
            <div className="absolute inset-0 flex items-end gap-2 px-1 sm:gap-3">
              {d.level.map((v, i) => (
                <span key={i} className="group/bar flex h-full flex-1 items-end justify-center">
                  <span
                    style={{ height: `${v * 10}%`, transitionDelay: `${i * 45}ms` }}
                    className={`w-full max-w-9 rounded-t-lg bg-gradient-to-t shadow-[0_8px_18px_-10px_rgba(16,185,129,0.8)] transition-[height,filter] duration-500 ease-out group-hover/bar:brightness-110 ${v === Math.max(...d.level) ? "from-emerald-700 to-emerald-500" : "from-emerald-400 to-emerald-200"}`}
                  />
                </span>
              ))}
            </div>
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400" aria-hidden>
            <span>Start</span><span>Mid</span><span>End</span>
          </div>
        </figure>
        <p className="mt-4 font-display font-bold">{d.focus}</p>
        <ul className="mt-2 space-y-1.5">{d.items.map((x) => <li key={x} className="flex gap-2 text-sm text-slate-600"><Check className="size-4 shrink-0 text-emerald-600" />{x}</li>)}</ul>
      </div>
      <SampleNote />
    </WindowFrame>
  );
}

/* Investors: filterable client book */
const INVESTORS = [
  { n: "Cedar Holdings", t: "Multifamily", goal: "Expand into 20+ unit assets", s: "Active" },
  { n: "J. Alvarez", t: "Single-family", goal: "BRRRR portfolio, needs leasing", s: "Nurture" },
  { n: "Summit Capital", t: "Multifamily", goal: "Takeover at acquisition", s: "Proposal" },
  { n: "M. Adeyemi", t: "Single-family", goal: "Out-of-state owner", s: "Active" },
  { n: "Harbor Group", t: "Mixed-use", goal: "Reporting for partners", s: "Discovery" },
];
export function InvestorBook() {
  const types = ["All", "Single-family", "Multifamily", "Mixed-use"] as const;
  const [f, setF] = useState<(typeof types)[number]>("All");
  const list = INVESTORS.filter((x) => f === "All" || x.t === f);
  return (
    <WindowFrame title="contacts / investor-clients" className="text-navy-900">
      <div className="p-4">
        <Segmented label="Asset type" options={types} value={f} onChange={setF} />
        <ul className="mt-3 min-h-[290px] divide-y divide-slate-100" aria-live="polite">
          {list.map((x, i) => <li key={x.n} className="flex items-center gap-3 py-3"><Avatar name={x.n} i={i} size="size-8" /><span className="mr-auto min-w-0"><span className="block text-sm font-bold">{x.n}</span><span className="block truncate text-xs text-slate-500">{x.goal}</span></span><Chip tone="violet">{x.s}</Chip></li>)}
        </ul>
      </div>
      <SampleNote>Fictional contacts</SampleNote>
    </WindowFrame>
  );
}
