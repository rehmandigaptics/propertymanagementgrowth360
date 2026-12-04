import { CalendarDays, CreditCard, Megaphone, Infinity as InfinityIcon, Waypoints, Zap } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const TOOLS = [
  { name: "GoHighLevel", role: "CRM & funnels", Icon: Zap },
  { name: "n8n", role: "Workflow automation", Icon: Waypoints },
  { name: "Google Ads", role: "Search lead gen", Icon: Megaphone },
  { name: "Meta", role: "Social lead gen", Icon: InfinityIcon },
  { name: "Stripe", role: "Payments", Icon: CreditCard },
  { name: "Google Calendar", role: "Scheduling", Icon: CalendarDays },
];

export function Ecosystem() {
  return (
    <section aria-labelledby="eco-title" className="relative border-b border-slate-200 bg-paper py-20 lg:py-24">
      <Reveal>
        <Container>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div data-reveal="up">
              <SectionHeading id="eco-title" eyebrow="Technology ecosystem" title="Connected Technology. Powerful Results.">
                Your CRM works with the tools you already rely on — or the ones you’re about to adopt.
              </SectionHeading>
            </div>
            <p data-reveal="up" data-delay="0.1" className="max-w-xs font-mono text-[11px] leading-relaxed text-slate-500">
              Supported or potential integrations. Names are trademarks of their respective owners and do not imply partnership or endorsement.
            </p>
          </div>

          <ul data-stagger-group className="mt-12 grid grid-cols-2 border-l border-t border-slate-300 sm:grid-cols-3 lg:grid-cols-6">
            {TOOLS.map(({ name, role, Icon }) => (
              <li
                key={name}
                data-stagger
                className="group relative border-b border-r border-slate-300 bg-white/40 p-6 transition-colors hover:bg-white sm:p-7"
              >
                <Icon className="size-6 text-slate-400 transition-colors duration-300 group-hover:text-emerald-600" strokeWidth={1.6} aria-hidden />
                <p className="mt-8 font-display text-lg font-bold text-navy-900">{name}</p>
                <p className="mt-1 text-xs text-slate-500">{role}</p>
                <span className="mt-4 inline-block font-mono text-[10px] uppercase tracking-wider text-emerald-700">Integration-ready</span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-emerald-500 transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
