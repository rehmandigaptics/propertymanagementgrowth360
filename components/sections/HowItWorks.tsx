"use client";

import { useRef } from "react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { useGsapScope } from "@/lib/gsap";

const STEPS = [
  { n: "01", t: "Understand Your Business", d: "We map your services, ideal owners, markets and current lead flow to find the biggest growth gaps.", out: ["Discovery workshop", "Growth opportunity map"] },
  { n: "02", t: "Configure Your CRM", d: "Pipelines, forms, calendars, messaging and reporting are built to match the way your team works.", out: ["Custom pipelines", "Integrations & data import"] },
  { n: "03", t: "Launch Lead Generation & Automations", d: "Campaigns go live while follow-ups, reminders and handoffs run automatically in the background.", out: ["Campaign launch", "Workflow automations"] },
  { n: "04", t: "Optimize and Scale", d: "We review reporting with you, refine what converts and expand into new markets and services.", out: ["Performance reviews", "Continuous optimization"] },
];

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);

  useGsapScope(ref, ({ gsap, reduced }) => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo("[data-hw-fill]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-hw-track]", start: "top 75%", end: "bottom+=260 60%", scrub: 0.6 } });
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo("[data-hw-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-hw-track]", start: "top 70%", end: "bottom 70%", scrub: 0.6 } });
    });
    gsap.from("[data-hw-dot]", { scale: 0.4, opacity: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.18, scrollTrigger: { trigger: "[data-hw-track]", start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} aria-labelledby="how-title" className="relative border-y border-slate-200 bg-white py-20 lg:py-28">
      <Reveal>
        <Container>
          <div data-reveal="up">
            <SectionHeading id="how-title" eyebrow="How it works" title="A Smarter Growth System in Four Steps.">
              A clear path from first conversation to a system that keeps compounding.
            </SectionHeading>
          </div>

          <div data-hw-track className="relative mt-14">
            {/* Track */}
            <div className="absolute bottom-4 left-[19px] top-4 w-px bg-slate-200 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[19px] lg:h-px lg:w-auto" aria-hidden>
              <i data-hw-fill className="absolute inset-0 origin-top bg-emerald-500 lg:origin-left" />
            </div>
            <ol data-stagger-group className="relative grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
              {STEPS.map((s) => (
                <li key={s.n} data-stagger className="relative pl-14 lg:pl-0 lg:pt-14">
                  <span data-hw-dot className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-emerald-500 bg-white font-mono text-xs font-semibold text-emerald-700 ring-8 ring-white">
                    {s.n}
                  </span>
                  <h3 className="font-display text-xl font-bold leading-snug text-navy-900">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{s.d}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-200 pt-4 font-mono text-[11px] uppercase tracking-wide text-slate-500">
                    {s.out.map((o) => (
                      <li key={o} className="flex items-center gap-2"><i className="size-1 bg-emerald-500" />{o}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
