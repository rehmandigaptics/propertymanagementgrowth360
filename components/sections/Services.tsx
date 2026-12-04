"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Globe,
  Mail,
  Megaphone,
  Mic,
  Search,
  Star,
  Zap,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

function Card({ children, href, label, className = "", dark = false }: { children: ReactNode; href: string; label: string; className?: string; dark?: boolean }) {
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article
      data-stagger
      onMouseMove={move}
      className={`spotlight group relative overflow-hidden rounded-2xl border p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 sm:p-7 ${
        dark
          ? "border-navy-700 bg-navy-900 text-white hover:border-emerald-500/50 hover:shadow-[0_24px_50px_-24px_rgba(16,185,129,0.4)]"
          : "border-slate-200 bg-white hover:border-emerald-500/50 hover:shadow-[0_24px_50px_-28px_rgba(11,22,40,0.35)]"
      } ${className}`}
    >
      {children}
      <Link href={href} aria-label={`Learn about ${label}`} className="absolute inset-0 z-10 rounded-2xl" />
    </article>
  );
}

function Num({ n, dark }: { n: string; dark?: boolean }) {
  return <span className={`font-mono text-[11px] ${dark ? "text-emerald-400" : "text-emerald-700"}`}>{n}</span>;
}

/* ---------- Illustrations ---------- */
function CrmArt() {
  return (
    <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden>
      {([
        ["New", "bg-sky-400", [["Marcus W.", "14-unit duplex", "$38k"], ["Tom O.", "6 short-term rentals", "$21k"], ["Dana R.", "Single-family home", "$9k"]]],
        ["Booked", "bg-emerald-400", [["Callum B.", "Tour Thu 2:30 PM", "$52k"], ["Wei C.", "Intro call Fri", "$29k"], ["Priya R.", "Owner call Tue", "$12k"]]],
        ["Signed", "bg-violet-400", [["Elena V.", "22-unit multifamily", "$74k"], ["Hannah L.", "HOA · 120 homes", "$96k"]]],
      ] as [string, string, string[][]][]).map(([n, c, cards]) => (
        <div key={n} className="rounded-md bg-white/5 p-2 ring-1 ring-white/10">
          <p className="mb-2 flex items-center justify-between text-[10px] font-semibold text-slate-300">
            <span className="flex items-center gap-1.5"><i className={`size-1.5 rounded-full ${c}`} />{n}</span>
            <span className="text-slate-500">{cards.length}</span>
          </p>
          {cards.map(([name, sub, val]) => (
            <div key={name} className="mb-1.5 rounded bg-white/10 p-1.5">
              <p className="flex items-center justify-between text-[10px] font-semibold text-white"><span className="truncate">{name}</span><span className="text-emerald-300">{val}</span></p>
              <p className="truncate text-[9px] text-slate-400">{sub}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function LeadGenArt() {
  const rows = [["Ads reach", "w-full", "bg-sky-400/80", "4,820"], ["Form submits", "w-[72%]", "bg-emerald-400/80", "128"], ["Booked calls", "w-[46%]", "bg-emerald-500", "46"], ["Signed owners", "w-[26%]", "bg-emerald-300", "18"]];
  return (
    <div className="mt-6" aria-hidden>
      <div className="space-y-2">
        {rows.map(([l, w, c, v]) => (
          <div key={l} className="flex items-center gap-3 text-[10px] text-slate-500"><span className="w-24 shrink-0">{l}</span><span className="h-4 flex-1 rounded-sm bg-slate-100"><i className={`block h-full rounded-sm ${w} ${c}`} /></span><span className="w-9 text-right font-semibold text-navy-900">{v}</span></div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
        {["Google Ads", "Meta Ads", "Local SEO", "Landing pages", "Referral campaigns"].map((t) => (
          <span key={t} className="rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">{t}</span>
        ))}
      </div>
      <p className="mt-3 font-mono text-[9px] text-slate-400">Illustrative sample figures</p>
    </div>
  );
}

function N8nArt() {
  const nodes = [{ x: 8, y: 14, l: "Webhook" }, { x: 8, y: 62, l: "Form" }, { x: 112, y: 38, l: "CRM" }, { x: 216, y: 14, l: "SMS" }, { x: 216, y: 62, l: "Slack" }];
  return (
    <svg viewBox="0 0 300 112" className="mt-5 w-full" aria-hidden>
      {[[0, 2], [1, 2], [2, 3], [2, 4]].map(([a, b], i) => (
        <path key={i} d={`M${nodes[a].x + 70} ${nodes[a].y + 14} C ${nodes[a].x + 95} ${nodes[a].y + 14}, ${nodes[b].x - 25} ${nodes[b].y + 14}, ${nodes[b].x} ${nodes[b].y + 14}`} fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" opacity=".75" />
      ))}
      {nodes.map((n) => (
        <g key={n.l}><rect x={n.x} y={n.y} width="70" height="28" rx="6" fill="#182b4a" stroke="#243a5e" /><circle cx={n.x + 12} cy={n.y + 14} r="4" fill="#10b981" /><text x={n.x + 22} y={n.y + 18} fontSize="10" fill="#e2e8f0" fontFamily="Inter, sans-serif">{n.l}</text></g>
      ))}
    </svg>
  );
}

function GhlArt() {
  return (
    <div className="mt-6 flex gap-3" aria-hidden>
      <div className="w-32 shrink-0 rounded-md border border-slate-200 bg-slate-50 p-2">
        <i className="block h-2 w-3/4 rounded bg-navy-900/80" /><i className="mt-1.5 block h-1.5 w-full rounded bg-slate-300" /><i className="mt-1 block h-1.5 w-5/6 rounded bg-slate-300" />
        <i className="mt-2.5 block h-5 rounded bg-emerald-500" /><i className="mt-2 block h-6 rounded bg-slate-200" />
      </div>
      <ul className="flex-1 space-y-1.5 text-[11px] text-slate-600">
        {["Sub-account & snapshot setup", "Pipelines & custom fields", "Funnels, forms & calendars", "Workflows & integrations"].map((t) => (
          <li key={t} className="flex items-center gap-2 rounded border border-slate-200 bg-white px-2 py-1.5"><i className="size-1.5 rounded-full bg-emerald-500" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

const SMALL = [
  { href: "/services/ai-voice-agents", n: "05", t: "AI Receptionist & Voice Agents", d: "Handle incoming inquiries, capture leads, answer common questions, and facilitate appointment booking.", Icon: Mic, tags: ["Lead capture", "Q&A", "Booking"] },
  { href: "/services/website-funnel-development", n: "06", t: "Website & Funnel Development", d: "Build high-converting property management websites, landing pages, and lead capture funnels.", Icon: Globe, tags: ["Websites", "Landing pages", "Funnels"] },
  { href: "/services/digital-marketing", n: "07", t: "Digital Marketing & SEO", d: "Increase online visibility through local SEO, Google Ads, Meta Ads, and targeted marketing campaigns.", Icon: Search, tags: ["Local SEO", "Google Ads", "Meta Ads"] },
  { href: "/services/reputation-management", n: "08", t: "Reputation Management", d: "Automate review requests, monitor customer feedback, and strengthen online credibility.", Icon: Star, tags: ["Review requests", "Feedback monitoring"] },
  { href: "/services/email-sms-marketing", n: "09", t: "Email & SMS Marketing", d: "Nurture property owner leads through personalized communication and automated follow-up campaigns.", Icon: Mail, tags: ["Email", "SMS", "Automated follow-up"] },
  { href: "/services/reporting-analytics", n: "10", t: "Reporting & Growth Analytics", d: "Track lead sources, campaign performance, sales pipelines, and conversion opportunities.", Icon: BarChart3, tags: ["Lead sources", "Campaigns", "Pipelines"] },
];

function ServiceCard({ href, n, t, d, Icon, tags }: (typeof SMALL)[number]) {
  return (
    // The first row of small cards gets extra room below the large showcase cards.
    <Card href={href} label={t} className={`flex flex-col lg:col-span-4 ${n <= "07" ? "lg:mt-8" : ""}`}>
      {/* Decoration: top accent and corner glow. */}
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 transition-[scale] duration-500 group-hover:scale-x-100 group-focus-within:scale-x-100" aria-hidden />
      <span className="pointer-events-none absolute -right-16 -top-16 -z-10 size-48 rounded-full bg-emerald-400/10 blur-2xl transition-colors duration-500 group-hover:bg-emerald-400/25" aria-hidden />

      <div className="flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-950 text-emerald-400 shadow-[0_14px_28px_-14px_rgba(11,22,40,0.7)] ring-1 ring-inset ring-white/10 transition-[background-color,color,rotate,scale,box-shadow] duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:from-emerald-400 group-hover:to-emerald-600 group-hover:text-navy-950 group-hover:shadow-[0_16px_30px_-12px_rgba(16,185,129,0.75)]">
          <Icon className="size-6" strokeWidth={1.7} aria-hidden />
        </span>
        <span className="font-display text-4xl font-extrabold leading-none text-slate-200 transition-colors duration-300 group-hover:text-emerald-500/50" aria-hidden>{n}</span>
      </div>

      <h3 className="mt-6 font-display text-xl font-bold text-navy-900">{t}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-500">{d}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li key={tag} className="rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors duration-300 group-hover:border-emerald-500/30 group-hover:bg-emerald-50 group-hover:text-emerald-800">{tag}</li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <span className="flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-navy-900 transition-colors group-hover:text-emerald-700" aria-hidden>
          Learn more
          <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-500/25 transition-[background-color,color,box-shadow] duration-300 group-hover:bg-emerald-500 group-hover:text-navy-950 group-hover:shadow-[0_10px_22px_-8px_rgba(16,185,129,0.8)] group-hover:ring-emerald-500">
            {/* On hover the arrow flies out to the top right and a second one follows it in. */}
            <ArrowUpRight className="size-[18px] transition-[translate] duration-300 group-hover:-translate-y-7 group-hover:translate-x-7" strokeWidth={2.2} />
            <ArrowUpRight className="absolute size-[18px] -translate-x-7 translate-y-7 transition-[translate] duration-300 group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2.2} />
          </span>
        </span>
      </div>
    </Card>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-paper py-20 lg:py-28">
      <div className="bg-grid-light mask-fade-b absolute inset-x-0 top-0 h-[520px] opacity-70" aria-hidden />
      <Reveal>
        <Container className="relative">
          <div data-reveal="up">
            <SectionHeading id="services-title" eyebrow="Services" title="Everything You Need to Grow Your Property Management Business.">
              One partner for the platform, the pipeline and the people-hours behind it — start with the CRM and add what you need.
            </SectionHeading>
          </div>

          <div data-stagger-group className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            <Card dark href="/crm-platform" label="Property Management CRM" className="lg:col-span-7">
              <div className="flex items-start justify-between"><Num n="01 · FLAGSHIP" dark /><ArrowUpRight className="size-5 text-slate-500 transition-colors group-hover:text-emerald-400" /></div>
              <h3 className="mt-3 font-display text-2xl font-bold">Property Management CRM</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">Centralize leads, property owner relationships, communications, appointments, and sales activities.</p>
              <CrmArt />
            </Card>

            <Card href="/services/lead-generation" label="Lead Generation" className="lg:col-span-5">
              <div className="flex items-start justify-between"><Num n="02" /><Megaphone className="size-5 text-slate-400 transition-colors group-hover:text-emerald-600" /></div>
              <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">Lead Generation</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">Attract qualified property owners, landlords, and real estate investors through targeted acquisition campaigns.</p>
              <LeadGenArt />
            </Card>

            <Card dark href="/services/n8n-automation" label="n8n Automation" className="lg:col-span-5">
              <div className="flex items-start justify-between"><Num n="03" dark /><Zap className="size-5 text-slate-500 transition-colors group-hover:text-emerald-400" /></div>
              <h3 className="mt-3 font-display text-2xl font-bold">n8n Automation Services</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">Build intelligent workflows, connect applications, eliminate repetitive tasks, and automate business processes.</p>
              <N8nArt />
            </Card>

            <Card href="/services/gohighlevel" label="GoHighLevel Services" className="lg:col-span-7">
              <div className="flex items-start justify-between"><Num n="04" /><Bot className="size-5 text-slate-400 transition-colors group-hover:text-emerald-600" /></div>
              <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">GoHighLevel Services</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">CRM setup, customization, sales pipelines, funnels, workflow automation, and GHL integrations.</p>
              <GhlArt />
            </Card>

            {SMALL.map((item) => (
              <ServiceCard key={item.n} {...item} />
            ))}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
