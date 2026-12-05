import Image from "next/image";
import { Building2, ChartColumn, Check, Layers, LifeBuoy, Megaphone, SlidersHorizontal, Zap } from "lucide-react";
import { Button, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const POINTS = [
  { t: "Property management industry specialization", d: "We speak your language — owners, doors, onboarding, retention — and build only for property managers.", Icon: Building2 },
  { t: "Customized CRM solutions", d: "Pipelines, fields and messaging shaped around your services and your team, not a generic template.", Icon: SlidersHorizontal },
  { t: "Intelligent business automation", d: "Follow-ups, reminders and handoffs run themselves so your people focus on relationships.", Icon: Zap },
  { t: "Centralized marketing and communication", d: "Campaigns, calls, texts and email feed one inbox and one source of truth.", Icon: Megaphone },
  { t: "Scalable technology infrastructure", d: "Start with what you need today and expand into new markets, teams and services.", Icon: Layers },
  { t: "Transparent performance reporting", d: "See what generates owners and what doesn’t, in plain language and clear dashboards.", Icon: ChartColumn },
  { t: "Dedicated implementation and support", d: "A real team that sets everything up, trains your staff and stays alongside you as you grow.", Icon: LifeBuoy },
];

export function WhyUs() {
  const features = POINTS.slice(0, -1);
  const support = POINTS[POINTS.length - 1];
  return (
    <section id="why" aria-labelledby="why-title" className="relative isolate overflow-hidden bg-navy-900 py-20 text-white lg:py-28">
      <div className="bg-grid-dark mask-fade-b absolute inset-x-0 top-0 -z-10 h-[420px] opacity-60" aria-hidden />
      <div className="absolute -left-40 top-1/3 -z-10 size-[480px] rounded-full bg-emerald-500/10 blur-[130px]" aria-hidden />
      <Reveal>
        <Container>
          <div data-reveal="up" className="grid grid-cols-1 items-end gap-5 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <SectionHeading id="why-title" tone="dark" eyebrow="Why PropertyManagementGrowth360?" title="More Than a CRM. Your Dedicated Growth Partner." />
            <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg lg:pb-1">
              Software alone doesn’t grow a management company. People, process and technology working together do.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[5fr_8fr]">
            <div data-reveal="mask" className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:h-full">
              <Image src="/propertymanagementgrowth360/images/property-management-team-planning.webp" alt="Property management team reviewing plans together around a laptop" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" aria-hidden />
              <div className="glass-dark absolute inset-x-4 bottom-4 hidden rounded-xl p-4 sm:block">
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">Implementation checklist</p>
                <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-slate-100">
                  {["Pipelines configured", "Forms & calendars live", "Automations tested"].map((t) => (
                    <li key={t} className="flex items-center gap-2"><Check className="size-3.5 shrink-0 text-emerald-400" aria-hidden />{t}</li>
                  ))}
                  <li className="flex items-center gap-2 text-slate-400"><i className="mx-0.5 size-2.5 shrink-0 rounded-full border border-slate-500" aria-hidden />Team training scheduled</li>
                </ul>
              </div>
            </div>

            {/* One light panel with hairline dividers, instead of many separate boxes. */}
            <div data-reveal="up" className="overflow-hidden rounded-2xl bg-slate-200 text-navy-900 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
              <ul data-stagger-group className="grid grid-cols-1 gap-px sm:grid-cols-2">
                {features.map(({ t, d, Icon }) => (
                  <li key={t} className="group bg-white transition-colors duration-300 hover:bg-emerald-50/70">
                    <div data-stagger className="flex h-full gap-4 p-6 xl:p-7">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-emerald-400 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-navy-950">
                        <Icon className="size-5" strokeWidth={1.7} aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-balance font-display text-[1.05rem] font-bold leading-snug">{t}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal="up" className="mt-5 flex flex-col gap-5 rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/20 via-emerald-500/[0.08] to-transparent p-6 sm:flex-row sm:items-center sm:p-7">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-500 text-navy-950">
              <support.Icon className="size-6" strokeWidth={1.7} aria-hidden />
            </span>
            <div className="flex-1">
              <h3 className="font-display text-xl font-bold leading-snug">{support.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{support.d}</p>
            </div>
            <Button href="/contact" size="lg" className="shrink-0" arrow>Contact Us</Button>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
