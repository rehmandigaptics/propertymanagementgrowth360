"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  BellRing,
  CalendarCheck,
  Check,
  Gauge,
  Inbox,
  LayoutGrid,
  MessageSquareText,
  ChartPie,
  Settings2,
  TrendingUp,
  Users,
} from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Button } from "@/components/ui/primitives";
import { Avatar, Chip, LEADS, Spark, WindowFrame } from "@/components/crm/parts";
import { useGsapScope } from "@/lib/gsap";

const STAGES = [
  { n: "New", c: 24, w: "w-full", color: "bg-sky-400" },
  { n: "Contacted", c: 17, w: "w-[78%]", color: "bg-amber-400" },
  { n: "Tour booked", c: 9, w: "w-[52%]", color: "bg-emerald-400" },
  { n: "Proposal", c: 5, w: "w-[34%]", color: "bg-violet-400" },
  { n: "Signed", c: 3, w: "w-[20%]", color: "bg-emerald-600" },
];

function HeroDashboard() {
  return (
    <WindowFrame title="app.growth360-crm.demo / owner-pipeline  ·  sample data" className="text-navy-900">
      <div className="flex">
        <div className="hidden w-12 shrink-0 flex-col items-center gap-4 border-r border-slate-200 bg-slate-50 py-4 text-slate-400 sm:flex" aria-hidden>
          <LayoutGrid className="size-4 text-emerald-600" />
          <Users className="size-4" />
          <Inbox className="size-4" />
          <CalendarCheck className="size-4" />
          <ChartPie className="size-4" />
          <Settings2 className="mt-auto size-4" />
        </div>
        <div className="min-w-0 flex-1 p-3.5 sm:p-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { l: "New owner leads", v: "24", d: "+6 this week", s: [3, 5, 4, 7, 6, 9, 12] },
              { l: "Tours booked", v: "9", d: "3 today", s: [2, 3, 3, 5, 4, 6, 7] },
              { l: "Pipeline value", v: "$412k", d: "annual mgmt fees", s: [4, 4, 6, 5, 8, 9, 11] },
            ].map((k) => (
              <div key={k.l} className="rounded-lg border border-slate-200 p-2.5">
                <p className="truncate text-[10px] font-medium text-slate-500">{k.l}</p>
                <p className="mt-1 font-display text-lg font-bold leading-none sm:text-xl">{k.v}</p>
                <Spark data={k.s} className="mt-1.5 h-5 w-full" />
                <p className="mt-0.5 hidden truncate text-[9px] font-medium text-emerald-600 sm:block">{k.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-[11px] font-semibold">Lead pipeline</p>
              <ul className="mt-2.5 space-y-1.5">
                {STAGES.map((s) => (
                  <li key={s.n} className="flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="w-[4.4rem] shrink-0 truncate">{s.n}</span>
                    <span className="h-3.5 flex-1 rounded-sm bg-slate-100">
                      <span data-bar className={`block h-full origin-left rounded-sm ${s.color} ${s.w}`} />
                    </span>
                    <span className="w-4 text-right font-semibold text-navy-900">{s.c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-[11px] font-semibold">Owner inquiries</p>
              <ul className="mt-2 divide-y divide-slate-100">
                {LEADS.slice(0, 4).map((l, i) => (
                  <li key={l.name} className="flex items-center gap-2 py-1.5">
                    <Avatar name={l.name} i={i} size="size-6" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold leading-tight">{l.name}</p>
                      <p className="truncate text-[9px] text-slate-500">{l.prop}</p>
                    </div>
                    <span className="lg:hidden xl:block"><Chip tone={l.tone}>{l.stage}</Chip></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}

function Float({ className, children, label }: { className: string; children: React.ReactNode; label?: string }) {
  return (
    <div data-float role="img" aria-label={label} className={`absolute z-20 hidden rounded-xl border border-white/15 bg-navy-800/95 p-3 text-white shadow-[0_22px_44px_-18px_rgba(0,0,0,0.75)] md:block ${className}`}>
      {children}
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGsapScope(ref, ({ gsap, reduced }) => {
    if (reduced) return;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from("[data-eyebrow]", { y: 16, opacity: 0, duration: 0.6 })
      .from("[data-hline]", { yPercent: 110, duration: 0.95, stagger: 0.12 }, "-=0.35")
      .from("[data-hfade]", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
      .from("[data-himg]", { clipPath: "inset(0 0 100% 0)", duration: 1.1 }, 0.2)
      .from("[data-himg] img", { scale: 1.2, duration: 1.5 }, 0.2)
      .from("[data-hdash]", { y: 70, opacity: 0, duration: 1 }, 0.6)
      .from("[data-bar]", { scaleX: 0, duration: 0.9, stagger: 0.07 }, 1.1)
      .from("[data-float]", { scale: 0.85, y: 20, opacity: 0, duration: 0.7, stagger: 0.14, ease: "back.out(1.6)" }, 1.0);

    gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
      gsap.to(el, {
        y: i % 2 ? 10 : -10,
        x: i % 2 ? -4 : 4,
        duration: 3 + i * 0.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.8,
      });
    });
  });

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-900 pt-[68px] text-white">
      <div className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-80" aria-hidden />
      <div className="absolute -right-40 top-10 -z-10 size-[620px] rounded-full bg-emerald-500/15 blur-[120px]" aria-hidden />
      <div className="absolute -left-40 bottom-0 -z-10 size-[420px] rounded-full bg-sky-500/10 blur-[120px]" aria-hidden />

      <Container className="grid grid-cols-1 items-center gap-12 pb-20 pt-12 lg:grid-cols-[minmax(0,6.3fr)_minmax(0,5.7fr)] lg:gap-10 lg:pb-28 lg:pt-20 xl:gap-16">
        <div>
          <div data-eyebrow>
            <Eyebrow tone="dark">Built for property management companies</Eyebrow>
          </div>
          <h1 id="hero-title" className="text-[2.25rem] font-extrabold leading-[1.06] sm:text-5xl xl:text-[3.1rem]">
            <span className="block overflow-hidden pb-1"><span data-hline className="block">Manage More Properties.</span></span>
            <span className="block overflow-hidden pb-1"><span data-hline className="block">Close More Deals.</span></span>
            <span className="block overflow-hidden pb-2"><span data-hline className="block w-fit bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-200 bg-clip-text text-transparent">Grow Smarter.</span></span>
          </h1>
          <p data-hfade className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
            An all-in-one CRM, lead generation, and automation solution built to help property management companies attract more property
            owners, streamline operations, and scale their business.
          </p>
          <div data-hfade className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg" arrow>
              Contact Us
            </Button>
            <Button size="lg" variant="ghost-dark" href="#crm">
              Explore Our CRM
            </Button>
          </div>
          <ul data-hfade className="mt-10 grid max-w-xl gap-x-6 gap-y-3.5 border-t border-white/10 pt-7 text-sm text-slate-300 sm:grid-cols-2">
            {["Purpose-built for property managers", "CRM, leads and automation in one", "Setup, migration and support included", "Automated follow-ups and reminders"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-400/10 text-emerald-400 ring-1 ring-inset ring-emerald-400/25">
                  <Check className="size-3.5" strokeWidth={2.6} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Composite visual */}
        <div className="relative md:h-[590px] xl:h-[640px]">
          <div data-himg className="relative h-56 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-72 md:absolute md:right-0 md:top-0 md:h-[66%] md:w-[74%]">
            <Image
              src="/propertymanagementgrowth360/images/luxury-apartment-building-dusk.webp"
              alt="Modern timber-clad residential home glowing at dusk"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-navy-900/20" aria-hidden />
          </div>

          <div data-hdash className="relative z-10 -mt-14 px-3 md:absolute md:bottom-14 md:left-0 md:mt-0 md:w-[88%] md:px-0">
            <HeroDashboard />
          </div>

          <Float className="left-[2%] top-[6%] w-[220px]" label="New property owner inquiry notification">
            <div className="flex items-center gap-2.5">
              <span className="relative grid size-8 place-items-center rounded-md bg-emerald-500/20 text-emerald-300">
                <BellRing className="size-4" />
                <span className="pulse-ring absolute inset-0 rounded-md border border-emerald-400" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold">New owner inquiry</p>
                <p className="text-[11px] text-slate-300">Marcus W. · 14-unit portfolio</p>
              </div>
            </div>
          </Float>

          <Float className="bottom-0 right-0 w-[210px] xl:w-[250px]" label="Automated follow-up sent">
            <div className="flex items-start gap-2.5">
              <MessageSquareText className="mt-0.5 size-4 shrink-0 text-emerald-300" />
              <div>
                <p className="text-xs font-semibold">Follow-up sent in 12s</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">“Thanks for reaching out — here’s a link to book a quick call.”</p>
              </div>
            </div>
          </Float>

          <Float className="bottom-3 left-0 w-[185px] xl:left-[3%] xl:w-[200px]" label="Appointment scheduled">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-md bg-sky-400/20 text-sky-300">
                <CalendarCheck className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold">Tour booked</p>
                <p className="text-[11px] text-slate-300">Thu 2:30 PM · Callum B.</p>
              </div>
            </div>
          </Float>

          <Float className="right-[3%] top-[-3%] w-[170px]" label="Portfolio growth">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
              <TrendingUp className="size-3.5 text-emerald-300" /> Portfolio growth
            </div>
            <p className="mt-1 font-display text-lg font-bold">+38 doors</p>
            <Spark data={[2, 3, 3, 5, 4, 7, 8, 11]} className="mt-1 h-6 w-full" />
          </Float>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex items-center gap-2 py-3 font-mono text-[11px] text-slate-500">
          <Gauge className="size-3.5" aria-hidden /> Dashboard visuals on this page use illustrative sample data.
        </Container>
      </div>
    </section>
  );
}
