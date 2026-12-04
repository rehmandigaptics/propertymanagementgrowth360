"use client";

import { useRef } from "react";
import { CalendarCheck, Check, FileInput, SquareKanban, LoaderCircle, MessageSquareReply, Rocket, RotateCcw, UserPlus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { useGsapScope } from "@/lib/gsap";

const NODES = [
  { t: "New Property Owner Lead", sub: "Trigger · Web form", d: "Owner of 14 units submits a quote request", Icon: FileInput },
  { t: "CRM Lead Capture", sub: "Action · CRM", d: "Contact created, source & campaign tagged", Icon: UserPlus },
  { t: "Automated Follow-up", sub: "Action · SMS + Email", d: "Personal text sent within seconds", Icon: MessageSquareReply },
  { t: "Appointment Booked", sub: "Condition · Calendar", d: "Owner picks a time; reminders scheduled", Icon: CalendarCheck },
  { t: "Sales Pipeline", sub: "Action · Pipeline", d: "Moved to “Call booked”; task assigned", Icon: SquareKanban },
  { t: "Client Onboarding", sub: "Action · Workflow", d: "Agreement, intake form and checklist sent", Icon: Rocket },
];

const LOG = [
  ["00:00.0", "webhook.received", "form: owner-quote · utm_source=google"],
  ["00:00.4", "crm.contact.create", "Marcus W. · 14 units · tagged ‘Google Ads’"],
  ["00:12.0", "sms.send", "“Thanks for reaching out — grab a time here…”"],
  ["02:41.7", "calendar.booked", "Thu 2:30 PM · reminders queued (24h, 1h)"],
  ["02:41.9", "pipeline.move", "New → Call booked · task assigned"],
  ["05:10.2", "onboarding.start", "agreement + intake form sent"],
];

export function Automation() {
  const ref = useRef<HTMLElement>(null);
  const replay = useRef<() => void>(() => {});

  useGsapScope(ref, ({ gsap, ScrollTrigger, reduced }) => {
    if (reduced) return;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-wf-node]");
    const lines = gsap.utils.toArray<HTMLElement>("[data-wf-line]");
    const logs = gsap.utils.toArray<HTMLElement>("[data-wf-log]");
    const status = ref.current!.querySelector<HTMLElement>("[data-wf-status]")!;

    const reset = () => {
      nodes.forEach((n) => (n.dataset.state = "idle"));
      gsap.set(lines, { "--p": 0 });
      gsap.set(logs, { opacity: 0, x: -10 });
      status.dataset.done = "false";
    };
    reset();

    const tl = gsap.timeline({ paused: true });
    tl.call(reset, [], 0);
    nodes.forEach((n, i) => {
      const at = 0.4 + i * 1.05;
      tl.call(() => { n.dataset.state = "run"; }, [], at);
      tl.fromTo(n, { y: 8 }, { y: 0, duration: 0.5, ease: "power2.out" }, at);
      tl.to(logs[i], { opacity: 1, x: 0, duration: 0.4 }, at + 0.3);
      tl.call(() => { n.dataset.state = "done"; }, [], at + 0.8);
      if (lines[i]) tl.to(lines[i], { "--p": 1, duration: 0.7, ease: "power1.inOut" }, at + 0.35);
    });
    tl.call(() => { status.dataset.done = "true"; }, [], 0.4 + nodes.length * 1.05);

    ScrollTrigger.create({ trigger: ref.current, start: "top 55%", once: true, onEnter: () => tl.play() });
    replay.current = () => tl.restart();
  });

  return (
    <section ref={ref} aria-labelledby="auto-title" className="relative isolate overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-60" aria-hidden />
      <Reveal>
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div data-reveal="up">
              <SectionHeading id="auto-title" tone="dark" eyebrow="Automation showcase" title="From First Inquiry to Signed Client. Automatically.">
                Every step runs on rails — with nothing slipping through the cracks between the first click and the signed agreement.
              </SectionHeading>
            </div>
            <button
              type="button"
              onClick={() => replay.current()}
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-md border border-white/20 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-400 hover:text-white lg:self-auto"
            >
              <RotateCcw className="size-4" aria-hidden /> Replay workflow
            </button>
          </div>

          <div data-reveal="up" className="mt-12 overflow-hidden rounded-xl border border-white/10 bg-navy-900 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-navy-950/60 px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex gap-1.5" aria-hidden><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /></span>
                <span className="truncate font-mono text-[11px] text-slate-400">workflow / new-owner-lead-to-client</span>
              </div>
              <span data-wf-status data-done="true" className="group/s flex shrink-0 items-center gap-2 font-mono text-[11px] text-slate-400">
                <i className="size-2 rounded-full bg-emerald-400 group-data-[done=false]/s:animate-pulse" aria-hidden />
                <span className="hidden group-data-[done=false]/s:inline">Running…</span>
                <span className="group-data-[done=false]/s:hidden">Completed · demo simulation</span>
              </span>
            </div>

            <div className="bg-grid-dark p-5 sm:p-8 lg:p-10">
              <ol className="flex flex-col items-stretch lg:flex-row lg:items-start">
                {NODES.map(({ t, sub, d, Icon }, i) => (
                  <li key={t} className="flex flex-col items-center lg:contents">
                    <div
                      data-wf-node
                      data-state="done"
                      className="wf-node w-full rounded-lg border border-navy-600 bg-navy-800 p-4 lg:w-[11.5rem] lg:shrink-0 xl:w-[12.5rem]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="grid size-9 place-items-center rounded-md bg-emerald-500/15 text-emerald-300"><Icon className="size-[18px]" /></span>
                        <span className="font-mono text-[10px] text-slate-500">0{i + 1}</span>
                      </div>
                      <p className="mt-3 font-display text-[15px] font-bold leading-snug">{t}</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{sub}</p>
                      <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-400">{d}</p>
                      <div className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[10px]">
                        <span data-st="idle" className="items-center gap-1.5 text-slate-500"><i className="size-1.5 rounded-full bg-slate-500" />WAITING</span>
                        <span data-st="run" className="items-center gap-1.5 text-amber-300"><LoaderCircle className="size-3 animate-spin" />RUNNING</span>
                        <span data-st="done" className="items-center gap-1.5 text-emerald-400"><Check className="size-3" />SUCCESS</span>
                      </div>
                    </div>
                    {i < NODES.length - 1 && (
                      <div className="flex h-10 items-center justify-center lg:h-[68px] lg:flex-1 lg:self-start">
                        <div data-wf-line className="wf-line h-full w-0.5 lg:h-0.5 lg:w-full lg:min-w-4" aria-hidden><i /></div>
                      </div>
                    )}
                  </li>
                ))}
              </ol>

              <div className="mt-8 rounded-lg border border-white/10 bg-navy-950/70 p-4 font-mono text-[11px] leading-6 text-slate-400 sm:text-xs" aria-label="Simulated execution log">
                <p className="mb-1 text-slate-500">$ run #2481 — simulated for demonstration</p>
                {LOG.map(([time, ev, msg]) => (
                  <p key={ev} data-wf-log className="flex flex-wrap gap-x-3">
                    <span className="text-slate-600">{time}</span>
                    <span className="text-emerald-400">{ev}</span>
                    <span className="min-w-0 flex-1 truncate">{msg}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-[11px] text-slate-500">Workflow shown is a front-end simulation. No live CRM, n8n or GoHighLevel connection is active in this preview.</p>
        </Container>
      </Reveal>
    </section>
  );
}
