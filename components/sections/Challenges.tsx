import Image from "next/image";
import { Clock3, FileStack, PhoneMissed, PlugZap, TrendingDown, UserRoundX } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const ITEMS = [
  { t: "Inconsistent property owner leads", d: "Feast-or-famine months because acquisition depends on referrals and guesswork.", Icon: UserRoundX },
  { t: "Missed calls and unanswered inquiries", d: "Owners comparing managers move on to whoever replies first.", Icon: PhoneMissed },
  { t: "Manual follow-ups", d: "Spreadsheets and sticky notes decide which lead gets a call back.", Icon: Clock3 },
  { t: "Disconnected software and workflows", d: "Leads, tenants, ads and calendars live in tools that never talk to each other.", Icon: PlugZap },
  { t: "Low lead-to-client conversion rates", d: "Without a pipeline, you can’t see where owners drop out — or fix it.", Icon: TrendingDown },
  { t: "Time-consuming administrative tasks", d: "Your team re-types data instead of serving the owners you already have.", Icon: FileStack },
];

export function Challenges() {
  return (
    <section aria-labelledby="challenge-title" className="relative bg-white py-20 lg:py-28">
      <div className="bg-dots mask-fade-b absolute inset-x-0 top-0 h-64 opacity-60" aria-hidden />
      <Reveal>
        <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16 xl:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal="mask" className="relative aspect-[4/3.4] overflow-hidden rounded-lg sm:aspect-[4/3] lg:aspect-[4/4.6]">
              <Image
                src="/propertymanagementgrowth360/images/property-manager-busy-desk.webp"
                alt="Busy property manager taking a phone call while writing notes at a desk with a laptop"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" aria-hidden />
              <div className="glass-dark absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-lg p-3.5 text-white sm:right-auto sm:max-w-xs">
                <span className="relative grid size-9 shrink-0 place-items-center rounded-md bg-emerald-500 text-navy-950">
                  <PhoneMissed className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Missed call → text back</p>
                  <p className="text-xs text-slate-300">“Sorry we missed you! How can we help with your property?”</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div data-reveal="up">
              <SectionHeading id="challenge-title" eyebrow="Industry challenges" title="Managing Properties Is Hard Enough. Growing Your Business Shouldn’t Be.">
                Most property management companies don’t have a demand problem — they have a systems problem. Here’s where growth quietly leaks out.
              </SectionHeading>
            </div>
            <ol data-stagger-group className="mt-10 space-y-3">
              {ITEMS.map(({ t, d, Icon }, i) => (
                <li
                  key={t}
                  data-stagger
                  className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-white to-slate-50 p-4 shadow-[0_1px_2px_rgba(11,22,40,0.04)] transition-[translate,border-color,box-shadow] duration-300 hover:translate-x-1 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_-26px_rgba(11,22,40,0.35)] sm:gap-5 sm:p-5"
                >
                  <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-emerald-500 to-teal-300 transition-[scale] duration-300 group-hover:scale-y-100" aria-hidden />
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-500/20 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-navy-950 group-hover:ring-emerald-500">
                    <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base font-bold text-navy-900 sm:text-lg">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{d}</p>
                  </div>
                  <span className="hidden font-display text-2xl font-extrabold leading-none text-slate-200 transition-colors duration-300 group-hover:text-emerald-500/50 sm:block" aria-hidden>0{i + 1}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
