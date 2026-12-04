"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { useGsapScope } from "@/lib/gsap";

const KPIS = [
  { l: "New property owner leads", v: 128, pre: "", suf: "", dec: 0, d: "+18% vs prior period" },
  { l: "Lead conversion rate", v: 18.4, pre: "", suf: "%", dec: 1, d: "+2.1 pts" },
  { l: "Appointment bookings", v: 46, pre: "", suf: "", dec: 0, d: "+9 this month" },
  { l: "Sales pipeline value", v: 412, pre: "$", suf: "k", dec: 0, d: "annual mgmt fees" },
];

const TREND = [4, 6, 5, 8, 9, 8, 12, 14, 13, 17, 19, 23];
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const CHANNELS = [
  { n: "Google Ads", v: 46 },
  { n: "Meta Ads", v: 31 },
  { n: "Organic search", v: 22 },
  { n: "Referrals", v: 14 },
  { n: "Missed-call text back", v: 9 },
];
const FUNNEL = [
  { n: "Leads", v: 128, w: 100 },
  { n: "Contacted", v: 96, w: 75 },
  { n: "Booked", v: 46, w: 36 },
  { n: "Signed", v: 18, w: 14 },
];

const W = 640, H = 220, P = 24;
const pts = TREND.map((v, i) => [P + (i / (TREND.length - 1)) * (W - P * 2), H - 28 - (v / 26) * (H - 56)] as const);
const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const area = `${line} L${pts[pts.length - 1][0]} ${H - 28} L${pts[0][0]} ${H - 28} Z`;

export function Analytics() {
  const ref = useRef<HTMLElement>(null);

  useGsapScope(ref, ({ gsap, reduced }) => {
    if (reduced) return;
    const trigger = { trigger: "[data-an-dash]", start: "top 75%", once: true } as const;
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count), dec = Number(el.dataset.dec);
      const o = { v: 0 };
      el.textContent = (0).toFixed(dec);
      gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", scrollTrigger: trigger, onUpdate: () => { el.textContent = o.v.toFixed(dec); }, onComplete: () => { el.textContent = end.toFixed(dec); } });
    });
    gsap.fromTo("[data-line]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: trigger });
    gsap.from("[data-area]", { opacity: 0, duration: 1.2, delay: 0.8, scrollTrigger: trigger });
    gsap.from("[data-dot]", { scale: 0, transformOrigin: "center", duration: 0.4, stagger: 0.1, delay: 0.4, ease: "back.out(2)", scrollTrigger: trigger });
    gsap.from("[data-hbar]", { scaleX: 0, transformOrigin: "left center", duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: trigger });
    gsap.fromTo("[data-donut]", { strokeDashoffset: 100 }, { strokeDashoffset: 100 - 18.4, duration: 1.6, ease: "power3.out", scrollTrigger: trigger });
  });

  return (
    <section ref={ref} aria-labelledby="an-title" className="relative bg-paper py-20 lg:py-28">
      <Reveal>
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div data-reveal="up">
              <SectionHeading id="an-title" eyebrow="Growth analytics" title="Know What’s Working. Improve What Isn’t.">
                See lead sources, conversion and pipeline value in one place — so every marketing dollar has a clear job.
              </SectionHeading>
            </div>
          </div>

          <div data-an-dash data-reveal="up" className="mt-12 overflow-hidden rounded-xl border border-navy-700 bg-navy-900 p-3 shadow-[0_40px_90px_-40px_rgba(11,22,40,0.6)] sm:p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {KPIS.map((k) => (
                <div key={k.l} className="rounded-lg border border-white/10 bg-navy-800 p-4 text-white">
                  <p className="text-xs text-slate-400">{k.l}</p>
                  <p className="mt-2 font-display text-3xl font-bold tabular-nums">
                    {k.pre}<span data-count={k.v} data-dec={k.dec}>{k.v.toFixed(k.dec)}</span>{k.suf}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-emerald-400"><ArrowUpRight className="size-3.5" aria-hidden />{k.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[1.7fr_1fr]">
              <div className="rounded-lg border border-white/10 bg-navy-800 p-4 text-white sm:p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold">Client acquisition trend</h3>
                  <span className="font-mono text-[10px] text-slate-500">New clients / month · sample</span>
                </div>
                <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full" role="img" aria-label="Line chart: sample client acquisition rising steadily over twelve months">
                  <defs>
                    <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity=".35" /><stop offset="100%" stopColor="#10b981" stopOpacity="0" /></linearGradient>
                  </defs>
                  {[0, 1, 2, 3].map((i) => <line key={i} x1={P} x2={W - P} y1={28 + i * 54} y2={28 + i * 54} stroke="#fff" strokeOpacity=".07" />)}
                  <path data-area d={area} fill="url(#areaG)" />
                  <path data-line d={line} pathLength={1} strokeDasharray="1" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {pts.map(([x, y], i) => (i % 3 === 2 || i === pts.length - 1) && <circle key={i} data-dot cx={x} cy={y} r="4.5" fill="#0b1628" stroke="#34d399" strokeWidth="2" />)}
                  {pts.map(([x], i) => <text key={i} x={x} y={H - 6} textAnchor="middle" fontSize="11" fill="#64748b">{MONTHS[i]}</text>)}
                </svg>
              </div>

              <div className="rounded-lg border border-white/10 bg-navy-800 p-4 text-white sm:p-5">
                <h3 className="font-display text-sm font-bold">Lead-to-client funnel</h3>
                <div className="mt-4 flex items-center gap-4">
                  <svg viewBox="0 0 40 40" className="size-24 shrink-0 -rotate-90" role="img" aria-label="Donut chart: sample conversion rate 18.4 percent">
                    <circle cx="20" cy="20" r="15.915" fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="4.5" />
                    <circle data-donut cx="20" cy="20" r="15.915" fill="none" stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - 18.4} />
                  </svg>
                  <div><p className="font-display text-2xl font-bold">18.4%</p><p className="text-xs text-slate-400">lead → signed</p></div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {FUNNEL.map((f) => (
                    <li key={f.n} className="text-xs">
                      <div className="mb-1 flex justify-between text-slate-400"><span>{f.n}</span><span className="font-semibold text-white">{f.v}</span></div>
                      <div className="h-1.5 rounded-full bg-white/10"><i data-hbar className="block h-full rounded-full bg-emerald-400" style={{ width: `${f.w}%` }} /></div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-white/10 bg-navy-800 p-4 text-white sm:p-5 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold">Marketing performance · leads by channel</h3>
                  <span className="font-mono text-[10px] text-slate-500">Sample</span>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
                  {CHANNELS.map((c) => (
                    <li key={c.n} className="grid grid-cols-[8.5rem_1fr_2rem] items-center gap-3 text-xs sm:grid-cols-[9.5rem_1fr_2rem]">
                      <span className="truncate text-slate-300">{c.n}</span>
                      <span className="h-2 rounded-full bg-white/10"><i data-hbar className="block h-full rounded-full bg-sky-400" style={{ width: `${(c.v / 46) * 100}%` }} /></span>
                      <span className="text-right font-semibold tabular-nums">{c.v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-[11px] text-slate-500">Sample data for illustration only.</p>
        </Container>
      </Reveal>
    </section>
  );
}
