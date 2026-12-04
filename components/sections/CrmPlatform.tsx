"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  BarChart3,
  CalendarClock,
  Contact,
  Inbox,
  SquareKanban,
  MessagesSquare,
  PhoneMissed,
  Route,
  Star,
  Users,
} from "lucide-react";
import { Container, SectionHeading, Button } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { WindowFrame } from "@/components/crm/parts";
import { gsap } from "gsap";
import {
  AttributionView,
  ContactsView,
  FollowUpView,
  InboxView,
  LeadsView,
  MissedCallView,
  PipelineView,
  ReportingView,
  ReputationView,
  SchedulingView,
} from "@/components/crm/views";

const TABS = [
  { id: "leads", label: "Lead Management", Icon: Users, View: LeadsView, path: "owner-leads", d: "Every property owner inquiry lands in one place — scored, assigned and ready for a fast first response." },
  { id: "pipeline", label: "Custom Sales Pipelines", Icon: SquareKanban, View: PipelineView, path: "pipelines", d: "Build pipelines for owner acquisition, onboarding or investor deals, with stage-based automation." },
  { id: "contacts", label: "Contact Management", Icon: Contact, View: ContactsView, path: "contacts", d: "A complete owner profile: properties, conversations, appointments and every touchpoint on one timeline." },
  { id: "followups", label: "SMS & Email Follow-ups", Icon: MessagesSquare, View: FollowUpView, path: "automations", d: "Multi-step SMS and email sequences that stop automatically when an owner replies or books." },
  { id: "scheduling", label: "Appointment Scheduling", Icon: CalendarClock, View: SchedulingView, path: "calendar", d: "Shareable booking links, calendar sync and automated reminders that cut down on no-shows." },
  { id: "missed", label: "Missed Call Text Back", Icon: PhoneMissed, View: MissedCallView, path: "missed-call", d: "When a call goes unanswered, an instant text keeps the conversation — and the lead — alive." },
  { id: "inbox", label: "Unified Inbox", Icon: Inbox, View: InboxView, path: "conversations", d: "SMS, email, social messages and call logs in a single conversation view for your whole team." },
  { id: "attribution", label: "Tracking & Attribution", Icon: Route, View: AttributionView, path: "attribution", d: "See which campaigns and channels produce booked calls and signed owners — not just clicks." },
  { id: "reputation", label: "Reputation Management", Icon: Star, View: ReputationView, path: "reputation", d: "Request reviews automatically after great service and monitor feedback in real time." },
  { id: "reports", label: "Reporting & Analytics", Icon: BarChart3, View: ReportingView, path: "reports", d: "Clear dashboards for lead flow, conversion and pipeline value to guide every growth decision." },
];

export function CrmPlatform() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const panel = panelRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !panel) return;
    const tween = gsap.fromTo(panel, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform" });
    return () => {
      tween.kill();
      gsap.set(panel, { clearProps: "opacity,transform" });
    };
  }, [active]);

  function onKey(e: KeyboardEvent, i: number) {
    const n = TABS.length;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  const T = TABS[active];

  return (
    <section id="crm" aria-labelledby="crm-title" className="relative isolate overflow-hidden bg-navy-900 py-20 text-white lg:py-28">
      <div className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-[70%] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" aria-hidden />
      <Reveal>
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div data-reveal="up">
              <SectionHeading id="crm-title" tone="dark" eyebrow="Flagship CRM platform" title="Your Entire Growth Operation. One Powerful CRM.">
                Ten core capabilities, designed around how property management companies actually win owners — explore the interface below.
              </SectionHeading>
            </div>
            <div data-reveal="up" data-delay="0.1" className="shrink-0">
              <Button href="/crm-platform#features" size="lg" arrow>Discover Our CRM</Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-10">
            <div
              role="tablist"
              aria-label="CRM capabilities"
              data-reveal="left"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-white/10 lg:px-0 lg:pb-0"
            >
              {TABS.map(({ id, label, Icon }, i) => (
                <button
                  key={id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={active === i}
                  aria-controls="crm-panel"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition-colors lg:rounded-none lg:border-0 lg:px-5 lg:py-3 ${
                    active === i
                      ? "border-emerald-400/60 bg-emerald-500/10 text-white lg:bg-gradient-to-r lg:from-emerald-500/15 lg:to-transparent"
                      : "border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {active === i && <span className="absolute inset-y-0 -left-px hidden w-0.5 bg-emerald-400 lg:block" aria-hidden />}
                  <Icon className={`size-4 shrink-0 ${active === i ? "text-emerald-400" : ""}`} aria-hidden />
                  {label}
                </button>
              ))}
            </div>

            <div data-reveal="right" id="crm-panel" role="tabpanel" aria-labelledby={`tab-${T.id}`} tabIndex={0} className="min-w-0">
              <div ref={panelRef}>
                <WindowFrame title={`app.growth360-crm.demo / ${T.path}  ·  sample data`} className="text-navy-900">
                  <T.View />
                </WindowFrame>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold">{T.label}</h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-400">{T.d}</p>
                  </div>
                  <p className="shrink-0 rounded border border-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-400">
                    Interactive preview · illustrative data
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
