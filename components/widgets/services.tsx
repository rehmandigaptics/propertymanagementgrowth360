"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MapPin, Monitor, Pause, Phone, Play, Smartphone, Star } from "lucide-react";
import { WindowFrame, Chip, Avatar, Spark } from "@/components/crm/parts";
import { Segmented, SampleNote } from "./shared";

/* ---------- Lead generation: channel → funnel ---------- */
const CHANNELS = {
  "Google Search": { note: "Owners actively searching for a manager", steps: [["Searches seen", 100], ["Landing page visits", 58], ["Owner inquiries", 26], ["Calls booked", 13]], terms: ["property management near me", "rental property manager", "hoa management company"] },
  "Meta Ads": { note: "Landlords reached before they start searching", steps: [["People reached", 100], ["Engaged", 41], ["Lead forms", 17], ["Calls booked", 6]], terms: ["Rental owners", "Local radius", "Lookalike audience"] },
  Referrals: { note: "Introductions from agents, vendors and past clients", steps: [["Partners nurtured", 100], ["Introductions", 52], ["Conversations", 37], ["Calls booked", 25]], terms: ["Agent partners", "Vendor network", "Past clients"] },
} as const;

export function ChannelFunnel() {
  const [ch, setCh] = useState<keyof typeof CHANNELS>("Google Search");
  const c = CHANNELS[ch];
  return (
    <WindowFrame title="acquisition / channel-view" className="text-navy-900">
      <div className="p-5">
        <Segmented label="Lead channel" options={Object.keys(CHANNELS) as (keyof typeof CHANNELS)[]} value={ch} onChange={setCh} />
        <p className="mt-3 text-sm text-slate-600">{c.note}</p>
        <ul className="mt-5 space-y-2">
          {c.steps.map(([l, w], i) => (
            <li key={l} className="flex justify-center">
              <div style={{ width: `${46 + w * 0.54}%` }} className={`flex justify-between rounded px-3 py-2.5 text-xs font-semibold transition-[width] duration-500 ${["bg-sky-100 text-sky-900", "bg-sky-200 text-sky-900", "bg-emerald-200 text-emerald-900", "bg-emerald-500 text-navy-950"][i]}`}>
                <span>{l}</span><span>{w}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-1.5">{c.terms.map((t) => <Chip key={t}>{t}</Chip>)}</div>
      </div>
      <SampleNote>Relative index, illustrative only — not a performance forecast</SampleNote>
    </WindowFrame>
  );
}

/* ---------- n8n: selectable recipes with a run simulation ---------- */
const RECIPES = {
  "New owner lead": ["Webhook: website form", "Create CRM contact", "Send SMS + email", "Notify leasing team"],
  "Maintenance intake": ["Trigger: email received", "Extract unit & issue", "Create work ticket", "Text vendor on call"],
  "Monthly owner report": ["Schedule: 1st of month", "Pull ledger export", "Build report PDF", "Email each owner"],
};

export function RecipeCanvas() {
  const [r, setR] = useState<keyof typeof RECIPES>("New owner lead");
  const [step, setStep] = useState(-1);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const stop = () => window.clearInterval(timer.current);
  const run = () => {
    stop();
    let i = 0;
    setStep(0);
    timer.current = window.setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= RECIPES[r].length) stop();
    }, 700);
  };
  return (
    <WindowFrame title="n8n / workflow-editor" className="text-navy-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
        <Segmented label="Workflow recipe" options={Object.keys(RECIPES) as (keyof typeof RECIPES)[]} value={r} onChange={(v) => { stop(); setR(v); setStep(-1); }} />
        <button type="button" onClick={run} className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-bold text-navy-950 hover:bg-emerald-400"><Play className="size-3.5" />Test run</button>
      </div>
      <ol className="bg-dots space-y-0 p-5" aria-live="polite">
        {RECIPES[r].map((n, i) => (
          <li key={n}>
            <div className={`flex items-center gap-3 rounded-lg border bg-white p-3 text-sm font-semibold transition-all duration-300 ${step > i ? "border-emerald-500" : step === i ? "border-amber-400 shadow-lg" : "border-slate-200"} ${i % 2 ? "ml-8" : "mr-8"}`}>
              <span className={`grid size-7 place-items-center rounded-md text-xs ${step > i ? "bg-emerald-500 text-navy-950" : "bg-navy-900 text-white"}`}>{step > i ? <Check className="size-4" /> : i + 1}</span>
              {n}
              {step === i && <span className="ml-auto font-mono text-[10px] text-amber-600">running…</span>}
            </div>
            {i < RECIPES[r].length - 1 && <div className="mx-auto h-4 w-px bg-slate-400" aria-hidden />}
          </li>
        ))}
      </ol>
      <SampleNote>Simulation only — no live n8n instance is connected</SampleNote>
    </WindowFrame>
  );
}

/* ---------- GoHighLevel: build checklist ---------- */
const BUILD = ["Sub-account & user roles", "Owner pipeline stages", "Custom fields: units, property type", "Booking calendar", "Lead capture form & funnel", "Follow-up workflows", "Missed call text back", "Reporting dashboard"];

export function BuildChecklist() {
  const [done, setDone] = useState<number[]>([0, 1, 2]);
  const pct = Math.round((done.length / BUILD.length) * 100);
  return (
    <WindowFrame title="ghl / implementation-plan" className="text-navy-900">
      <div className="p-5">
        <div className="flex items-end justify-between"><p className="font-display font-bold">Account build</p><p className="font-display text-2xl font-bold text-emerald-600">{pct}%</p></div>
        <div className="mt-2 h-2 rounded-full bg-slate-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Build progress"><div className="h-full rounded-full bg-emerald-500 transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
        <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {BUILD.map((b, i) => {
            const on = done.includes(i);
            return (
              <li key={b}>
                <button type="button" aria-pressed={on} onClick={() => setDone(on ? done.filter((d) => d !== i) : [...done, i])} className={`flex h-full w-full items-center gap-2 rounded-md border p-2.5 text-left text-xs font-medium transition-colors ${on ? "border-emerald-300 bg-emerald-50" : "border-slate-200 hover:border-slate-400"}`}>
                  <span className={`grid size-4 shrink-0 place-items-center rounded border ${on ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300"}`}>{on && <Check className="size-3" />}</span>{b}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <SampleNote>Tick items to preview how an implementation is tracked</SampleNote>
    </WindowFrame>
  );
}

/* ---------- AI voice: call transcript ---------- */
const CALL = [
  ["AI", "Thanks for calling Harbor Property Management. How can I help?"],
  ["Caller", "I own a few rentals and I’m looking for a new manager."],
  ["AI", "Happy to help. How many units, and what area are they in?"],
  ["Caller", "Six units, on the east side."],
  ["AI", "Great. I have Thursday at 2:30 for a call with our owner specialist. Does that work?"],
  ["Caller", "Yes, that works."],
];
const CAPTURED: [number, string, string][] = [[1, "Intent", "Owner — new management"], [3, "Units", "6"], [3, "Area", "East side"], [5, "Booked", "Thu 2:30 PM"]];

export function CallSimulator() {
  const [n, setN] = useState(CALL.length);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing || n >= CALL.length) return;
    const t = window.setTimeout(() => setN((x) => x + 1), 1100);
    return () => window.clearTimeout(t);
  }, [playing, n]);
  const active = playing && n < CALL.length;
  return (
    <WindowFrame title="voice-agent / call-preview" className="text-navy-900">
      <div className="flex items-center gap-3 border-b border-slate-100 p-4">
        <span className="grid size-9 place-items-center rounded-full bg-emerald-500 text-navy-950"><Phone className="size-4" /></span>
        <div className="mr-auto"><p className="text-sm font-bold">Inbound call · after hours</p><p className="text-[11px] text-slate-500">(555) 014-7781</p></div>
        <button type="button" onClick={() => { if (active) setPlaying(false); else { if (n >= CALL.length) setN(0); setPlaying(true); } }} className="inline-flex items-center gap-1.5 rounded-md bg-navy-900 px-3 py-1.5 text-xs font-bold text-white">
          {active ? <><Pause className="size-3.5" />Pause</> : <><Play className="size-3.5" />Play call</>}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_1fr]">
        <ul className="min-h-[310px] space-y-2 p-4" aria-live="polite">
          {CALL.slice(0, n).map(([who, text]) => (
            <li key={text} className={`max-w-[88%] rounded-lg px-3 py-2 text-xs leading-relaxed ${who === "AI" ? "bg-slate-100" : "ml-auto bg-navy-900 text-white"}`}>
              <b className="mr-1 text-[10px] uppercase opacity-60">{who}</b>{text}
            </li>
          ))}
        </ul>
        <dl className="border-t border-slate-100 bg-slate-50 p-4 sm:border-l sm:border-t-0">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Captured to CRM</p>
          {CAPTURED.map(([at, k, v]) => (
            <div key={k} className="mb-3"><dt className="text-[11px] text-slate-500">{k}</dt><dd className="text-sm font-semibold">{n > at ? v : "—"}</dd></div>
          ))}
        </dl>
      </div>
      <SampleNote>Scripted example transcript — no audio or live calls</SampleNote>
    </WindowFrame>
  );
}

/* ---------- Website & funnels: step + device preview ---------- */
const FSTEPS = {
  "Landing page": {
    h: "Full-service management for rental owners",
    p: "We handle leasing, rent collection, maintenance and owner reporting, so your rental runs without late-night calls.",
    f: ["Free rental analysis", "See our services"],
    cards: [["Tenant placement", "Marketing, showings and screening"], ["Maintenance", "Requests logged and coordinated"], ["Owner reporting", "Clear monthly statements"]],
  },
  "Rental analysis form": {
    h: "Tell us about your property",
    p: "Share a few details and we’ll prepare a rental estimate and management plan.",
    f: ["Property address", "Number of units", "Your email"],
    cards: [["Step 1", "Send your property details"], ["Step 2", "We review comparable rents"], ["Step 3", "Get your analysis"]],
  },
  "Booking page": {
    h: "Pick a time to talk",
    p: "Choose a 15-minute call with an owner specialist. Reminders are sent by text and email.",
    f: ["Tue 10:00", "Wed 1:30", "Thu 2:30"],
    cards: [["Your goals", "Occupancy, income and time saved"], ["Our process", "How onboarding and handover work"], ["Questions", "Fees, terms and next steps"]],
  },
};

export function FunnelPreview() {
  const [step, setStep] = useState<keyof typeof FSTEPS>("Landing page");
  const [mobile, setMobile] = useState(false);
  const s = FSTEPS[step];
  const landing = step === "Landing page";
  const form = step === "Rental analysis form";
  return (
    <WindowFrame title="funnel-builder / owner-acquisition" className="text-navy-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-3">
        <Segmented label="Funnel step" options={Object.keys(FSTEPS) as (keyof typeof FSTEPS)[]} value={step} onChange={setStep} />
        <div className="flex gap-1">
          {[false, true].map((m) => (
            <button key={String(m)} type="button" aria-pressed={mobile === m} aria-label={m ? "Mobile preview" : "Desktop preview"} onClick={() => setMobile(m)} className={`grid size-8 place-items-center rounded-md ${mobile === m ? "bg-emerald-500 text-navy-950" : "bg-slate-100 text-slate-500"}`}>
              {m ? <Smartphone className="size-4" /> : <Monitor className="size-4" />}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-slate-100 p-4">
        <div className={`mx-auto min-h-[290px] rounded-lg bg-white p-5 shadow transition-[max-width] duration-500 ${mobile ? "max-w-[230px]" : "max-w-full"}`}>
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 text-[10px]">
            <span className="font-display text-xs font-extrabold">Your Company</span>
            {!mobile && <span className="hidden gap-4 text-slate-500 sm:flex"><span>Services</span><span>Owners</span><span>About</span></span>}
            <span className="rounded bg-navy-900 px-2 py-1 font-semibold text-white">Contact</span>
          </div>
          <p className="mt-4 max-w-md font-display text-lg font-bold leading-snug">{s.h}</p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500">{s.p}</p>
          <div className={`mt-4 flex gap-2 ${mobile || form ? "flex-col" : "flex-row flex-wrap"}`}>
            {s.f.map((x, i) => (
              <span key={x} className={`rounded-md px-3 py-2 text-xs font-semibold ${landing && i === 0 ? "bg-emerald-500" : "border border-slate-300"} ${form ? "max-w-sm font-normal text-slate-400" : "text-navy-900"}`}>{x}</span>
            ))}
            {form && <span className="max-w-sm rounded-md bg-emerald-500 px-3 py-2 text-center text-xs font-semibold">Get my rental analysis</span>}
          </div>
          <div className={`mt-5 grid gap-2 ${mobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
            {s.cards.map(([t, d]) => (
              <div key={t} className="rounded-md bg-slate-100 p-3">
                <span className="mb-2 grid size-5 place-items-center rounded bg-emerald-500/20 text-emerald-700"><Check className="size-3" /></span>
                <p className="text-xs font-bold">{t}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SampleNote>Sample preview of a three-step owner funnel</SampleNote>
    </WindowFrame>
  );
}

/* ---------- Digital marketing: ad previews ---------- */
const ADS = {
  "Google Ads": { head: "Property Management Done Right | Free Rental Analysis", body: "Responsive owner communication, clear reporting and tenant placement. Book a call today.", goal: "Capture active searchers", target: ["High-intent keywords", "Service-area targeting", "Call extensions", "Negative keywords"] },
  "Meta Ads": { head: "Tired of midnight maintenance calls?", body: "Hand your rental to a local team. Get a free rental analysis in a few clicks.", goal: "Create demand among landlords", target: ["Local radius", "Instant lead forms", "Creative testing", "Lookalikes"] },
  Retargeting: { head: "Still comparing property managers?", body: "See exactly how onboarding works — and what to ask any company before you sign.", goal: "Bring visitors back", target: ["Site visitors", "Video viewers", "Form abandoners", "Frequency caps"] },
};

export function CampaignBoard() {
  const [k, setK] = useState<keyof typeof ADS>("Google Ads");
  const a = ADS[k];
  return (
    <WindowFrame title="campaigns / owner-acquisition" className="text-navy-900">
      <div className="p-5">
        <Segmented label="Campaign type" options={Object.keys(ADS) as (keyof typeof ADS)[]} value={k} onChange={setK} />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[1.3fr_1fr]">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-[11px] font-bold text-slate-500">Sponsored · yourcompany.com</p>
            <p className="mt-2 font-semibold leading-snug text-sky-800">{a.head}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{a.body}</p>
            <span className="mt-3 inline-block rounded bg-slate-100 px-3 py-1.5 text-xs font-semibold">Get rental analysis</span>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Objective</p>
            <p className="text-sm font-bold">{a.goal}</p>
            <ul className="mt-3 space-y-1.5">{a.target.map((t) => <li key={t} className="flex gap-2 text-xs text-slate-600"><Check className="size-3.5 text-emerald-600" />{t}</li>)}</ul>
          </div>
        </div>
      </div>
      <SampleNote>Example ad copy for illustration</SampleNote>
    </WindowFrame>
  );
}

/* ---------- SEO: local search preview ---------- */
const QUERIES = ["property management near me", "hoa management company", "vacation rental manager"] as const;

export function SearchPreview() {
  const [q, setQ] = useState<(typeof QUERIES)[number]>(QUERIES[0]);
  return (
    <WindowFrame title="search / local-visibility" className="text-navy-900">
      <div className="p-5">
        <Segmented label="Example search" options={QUERIES} value={q} onChange={setQ} />
        <div className="mt-4 rounded-full border border-slate-300 px-4 py-2 text-sm">{q}</div>
        <div className="bg-grid-light relative mt-4 h-28 rounded-lg border border-slate-200 bg-slate-50 [background-size:24px_24px]">
          {[["22%", "40%"], ["55%", "20%"], ["72%", "62%"]].map(([l, t], i) => <MapPin key={i} style={{ left: l, top: t }} className={`absolute size-6 ${i === 0 ? "fill-emerald-500 text-navy-900" : "fill-slate-300 text-slate-500"}`} />)}
        </div>
        <ol className="mt-3 divide-y divide-slate-100">
          {["Your Company", "Competitor listing", "Competitor listing"].map((n, i) => (
            <li key={i} className={`flex items-center justify-between rounded px-2 py-2.5 ${i === 0 ? "bg-emerald-50" : ""}`}>
              <span><span className="block text-sm font-semibold">{n}</span><span className="text-[11px] text-slate-500">Property management · Open now</span></span>
              {i === 0 && <Chip tone="green">Goal position</Chip>}
            </li>
          ))}
        </ol>
      </div>
      <SampleNote>Illustrates the goal of local SEO — rankings are never guaranteed</SampleNote>
    </WindowFrame>
  );
}

/* ---------- Reputation: review reply desk ---------- */
const REVIEWS = [
  { who: "Rental owner", stars: 5, text: "Onboarding was organized and they keep me updated.", reply: "Thank you! We’re glad onboarding felt organized. We’re here whenever you need us." },
  { who: "Resident", stars: 3, text: "Repair got done but took a while to schedule.", reply: "Thanks for the honest feedback, and sorry for the wait. We’d like to hear more — our team will reach out directly." },
  { who: "HOA board member", stars: 4, text: "Clear reports before every meeting.", reply: "Appreciate it! We’ll keep the reporting clear and on time ahead of each meeting." },
];

export function ReviewDesk() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  return (
    <WindowFrame title="reputation / review-inbox" className="text-navy-900">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.3fr]">
        <ul className="border-b border-slate-100 sm:border-b-0 sm:border-r">
          {REVIEWS.map((x, k) => (
            <li key={x.who}>
              <button type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`flex w-full gap-2.5 p-3 text-left ${i === k ? "bg-emerald-50" : "hover:bg-slate-50"}`}>
                <Avatar name={x.who} i={k} />
                <span><span className="block text-xs font-bold">{x.who}</span><span className="flex" aria-label={`${x.stars} stars`}>{[1, 2, 3, 4, 5].map((s) => <Star key={s} className={`size-3 ${s <= x.stars ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} />)}</span></span>
              </button>
            </li>
          ))}
        </ul>
        <div className="p-4">
          <p className="text-sm text-slate-700">“{r.text}”</p>
          <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">Suggested reply</p>
          <p className="mt-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed">{r.reply}</p>
          <p className="mt-3 text-[11px] text-slate-500">Your team reviews and approves replies before posting.</p>
        </div>
      </div>
      <SampleNote>Example reviews written for demonstration — not customer testimonials</SampleNote>
    </WindowFrame>
  );
}

/* ---------- Email & SMS: sequence with preview ---------- */
const SEQ = [
  { day: "Instant", ch: "SMS", subject: "", body: "Hi Jordan, thanks for asking about management for your rental. When’s a good time for a quick call?" },
  { day: "Day 1", ch: "Email", subject: "Your rental analysis: what happens next", body: "Here’s what we look at — location, condition, comparable rents and your goals — and how long it takes." },
  { day: "Day 4", ch: "SMS", subject: "", body: "Any questions about switching managers? Happy to walk you through the handover." },
  { day: "Day 10", ch: "Email", subject: "A checklist for choosing a property manager", body: "Eight questions to ask any company about fees, maintenance, reporting and tenant screening." },
];

export function SequencePreview() {
  const [i, setI] = useState(0);
  const m = SEQ[i];
  return (
    <WindowFrame title="sequences / owner-nurture" className="text-navy-900">
      <ol className="grid grid-cols-4 border-b border-slate-100">
        {SEQ.map((s, k) => (
          <li key={s.day}>
            <button type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`w-full border-b-2 px-1 py-3 text-center ${i === k ? "border-emerald-500 bg-emerald-50" : "border-transparent hover:bg-slate-50"}`}>
              <span className="block text-xs font-bold">{s.day}</span><span className="text-[10px] text-slate-500">{s.ch}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="min-h-[220px] bg-slate-50 p-5">
        {m.ch === "SMS" ? (
          <div className="mx-auto max-w-[250px] rounded-[1.6rem] border-[5px] border-navy-900 bg-white p-4">
            <p className="mb-3 text-center text-[11px] font-semibold text-slate-500">Your Company</p>
            <p className="rounded-lg rounded-bl-sm bg-slate-100 p-3 text-xs leading-relaxed">{m.body}</p>
            <p className="mt-2 text-[10px] text-slate-400">Reply STOP to opt out</p>
          </div>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-[11px] text-slate-500">From: Your Company</p>
            <p className="mt-1 border-b border-slate-100 pb-2 font-semibold">{m.subject}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{m.body}</p>
            <p className="mt-4 text-[10px] text-slate-400">Unsubscribe · Manage preferences</p>
          </div>
        )}
      </div>
      <SampleNote>Sample message copy · send only with proper consent</SampleNote>
    </WindowFrame>
  );
}

/* ---------- Reporting: range-switching dashboard ---------- */
const RANGES = {
  "30 days": { k: ["42", "11", "$186k"], line: [3, 5, 4, 7, 6, 9, 8, 11], src: [18, 12, 7, 5] },
  "90 days": { k: ["128", "34", "$412k"], line: [8, 9, 12, 11, 15, 17, 16, 21], src: [46, 31, 22, 14] },
  "12 months": { k: ["486", "129", "$1.3M"], line: [14, 18, 22, 27, 31, 35, 42, 48], src: [170, 118, 92, 61] },
};
const SRC = ["Google Ads", "Meta Ads", "Organic", "Referrals"];

export function ReportDashboard() {
  const [r, setR] = useState<keyof typeof RANGES>("90 days");
  const d = RANGES[r];
  return (
    <WindowFrame title="reports / growth-overview" className="text-navy-900">
      <div className="p-5">
        <Segmented label="Date range" options={Object.keys(RANGES) as (keyof typeof RANGES)[]} value={r} onChange={setR} />
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {["Owner leads", "Calls booked", "Pipeline value"].map((l, i) => (
            <div key={l} className="rounded-lg border border-slate-200 p-3"><p className="truncate text-[11px] text-slate-500">{l}</p><p className="font-display text-xl font-bold">{d.k[i]}</p></div>
          ))}
        </div>
        <Spark data={d.line} className="mt-4 h-24 w-full" />
        <ul className="mt-4 space-y-2">
          {SRC.map((s, i) => (
            <li key={s} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-3 text-xs">
              <span>{s}</span><span className="h-2 rounded-full bg-slate-100"><i className="block h-full rounded-full bg-navy-900 transition-[width] duration-500" style={{ width: `${(d.src[i] / d.src[0]) * 100}%` }} /></span><b className="text-right">{d.src[i]}</b>
            </li>
          ))}
        </ul>
      </div>
      <SampleNote />
    </WindowFrame>
  );
}
