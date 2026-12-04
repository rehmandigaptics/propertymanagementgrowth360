"use client";

import { Button } from "@/components/ui/primitives";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Search } from "lucide-react";
import { Accordion, type Faq } from "@/components/page/Accordion";
import { SERVICES } from "@/lib/site";
import { Segmented } from "./shared";

/* ---------- CRM: integrations filter ---------- */
const INTEGRATIONS = [
  ["GoHighLevel", "CRM & marketing", "CRM, funnels, calendars and workflows."],
  ["n8n", "Automation", "Custom workflows between apps and APIs."],
  ["Google Ads", "Advertising", "Search campaigns with lead and call tracking."],
  ["Meta", "Advertising", "Lead forms and social campaigns."],
  ["Google Calendar", "Scheduling", "Availability and appointment sync."],
  ["Stripe", "Payments", "Collect fees and invoices where appropriate."],
  ["Email providers", "Communication", "Send and log email conversations."],
  ["SMS & phone", "Communication", "Texting, calls and missed call text back."],
  ["Property software", "Automation", "Connected only where an API or export allows."],
] as const;

export function IntegrationGrid() {
  const cats = ["All", "CRM & marketing", "Automation", "Advertising", "Communication", "Scheduling", "Payments"] as const;
  const [c, setC] = useState<(typeof cats)[number]>("All");
  return (
    <div>
      <Segmented label="Integration category" options={cats} value={c} onChange={setC} />
      <ul className="mt-6 grid grid-cols-1 border-l border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {INTEGRATIONS.filter((i) => c === "All" || i[1] === c).map(([n, cat, d]) => (
          <li key={n} className="border-b border-r border-slate-300 bg-white p-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-700">{cat}</p>
            <h3 className="mt-3 font-display text-lg font-bold">{n}</h3>
            <p className="mt-1 text-sm text-slate-600">{d}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500">Supported or potential integrations, subject to your plan and each provider’s API. Trademarks belong to their owners; no partnership is implied. No live integrations run in this website preview.</p>
    </div>
  );
}

/* ---------- Services: goal finder ---------- */
const GOALS = {
  "More owner leads": ["lead-generation", "digital-marketing", "seo"],
  "Faster follow-up": ["email-sms-marketing", "ai-voice-agents", "gohighlevel"],
  "Less admin work": ["n8n-automation", "gohighlevel", "reporting-analytics"],
  "Stronger credibility": ["reputation-management", "website-funnel-development", "seo"],
};

export function ServiceFinder() {
  const [g, setG] = useState<keyof typeof GOALS>("More owner leads");
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 text-navy-900 sm:p-7">
      <p className="mb-3 font-display text-lg font-bold">What do you want to improve first?</p>
      <Segmented label="Business goal" options={Object.keys(GOALS) as (keyof typeof GOALS)[]} value={g} onChange={setG} />
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-live="polite">
        {GOALS[g].map((slug, i) => {
          const s = SERVICES.find((x) => x.slug === slug)!;
          return (
            <li key={slug}>
              <Link href={s.href} className="group flex h-full flex-col rounded-lg border border-slate-200 p-4 transition-colors hover:border-emerald-500">
                <span className="flex items-center justify-between"><s.Icon className="size-5 text-emerald-600" /><span className="font-mono text-[10px] text-slate-400">{i === 0 ? "START HERE" : "THEN"}</span></span>
                <span className="mt-4 font-display font-bold">{s.title}</span>
                <span className="mt-1 text-sm text-slate-500">{s.short}</span>
                <ArrowUpRight className="mt-3 size-4 text-slate-400 group-hover:text-emerald-600" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-slate-500">Everything connects back to the <Link href="/crm-platform" className="font-semibold text-emerald-700 underline">CRM platform</Link>.</p>
    </div>
  );
}

/* ---------- Pricing: scope builder (no prices) ---------- */
const MODULES = ["CRM platform setup", "Data migration", "Lead generation", "n8n automations", "AI voice agent", "Website or funnel", "SEO", "Paid advertising", "Reputation management", "Email & SMS marketing"];

export function ScopeBuilder() {
  const [picked, setPicked] = useState<string[]>(["CRM platform setup"]);
  const toggle = (m: string) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[7fr_5fr]">
      <fieldset className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <legend className="sr-only">Choose what you need</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {MODULES.map((m) => {
            const on = picked.includes(m);
            return (
              <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm font-medium transition-colors ${on ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:border-slate-400"}`}>
                <input type="checkbox" checked={on} onChange={() => toggle(m)} className="size-4 accent-emerald-600" />
                {m}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="rounded-xl bg-navy-900 p-6 text-white" aria-live="polite">
        <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">Your scope · {picked.length} selected</p>
        {picked.length ? (
          <ul className="mt-4 space-y-2">{picked.map((m) => <li key={m} className="flex gap-2 text-sm"><Check className="size-4 shrink-0 text-emerald-400" />{m}</li>)}</ul>
        ) : (
          <p className="mt-4 text-sm text-slate-400">Choose at least one item to outline your scope.</p>
        )}
        <p className="my-5 border-t border-white/10 pt-4 text-sm text-slate-400">Pricing is quoted after a short discovery call — we don’t publish figures that may not fit your portfolio.</p>
        <Button href="/contact" className="w-full" arrow>Request a custom quote</Button>
      </div>
    </div>
  );
}

/* ---------- FAQs: search + categories ---------- */
export function FaqExplorer({ groups }: { groups: { name: string; items: Faq[] }[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const term = q.trim().toLowerCase();
  const shown = groups
    .filter((g) => cat === "All" || g.name === cat)
    .map((g) => ({ ...g, items: g.items.filter((i) => !term || (i.q + i.a).toLowerCase().includes(term)) }))
    .filter((g) => g.items.length);
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[17rem_1fr]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <label htmlFor="faq-search" className="text-sm font-semibold">Search questions</label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-3 top-3 size-4 text-slate-400" aria-hidden />
          <input id="faq-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. integrate" className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
        </div>
        <div className="mt-4"><Segmented label="FAQ category" options={["All", ...groups.map((g) => g.name)]} value={cat} onChange={setCat} /></div>
      </div>
      <div className="space-y-12" aria-live="polite">
        {shown.map((g) => (
          <div key={g.name}>
            <h2 className="mb-3 text-xl font-bold">{g.name}</h2>
            <Accordion items={g.items} initial={null} />
          </div>
        ))}
        {!shown.length && <p className="text-slate-600">No questions match “{q}”. <Link href="/contact" className="font-semibold text-emerald-700 underline">Ask us directly</Link>.</p>}
      </div>
    </div>
  );
}
