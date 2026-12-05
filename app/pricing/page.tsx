import { Button } from "@/components/ui/primitives";
import { Check, Layers, TrendingUp, Users } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, PointGrid, Section } from "@/components/page/blocks";
import { ScopeBuilder } from "@/components/widgets/main";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Pricing & Plans", "Custom-quoted CRM, automation and growth plans for property management companies. Outline your scope and request a quote.", "/pricing", "/propertymanagementgrowth360/images/owner-signing-management-agreement.webp");

const PLANS = [
  { n: "CRM Foundation", for: "Getting organized", Icon: Users, items: ["Owner pipeline and contacts", "Shared inbox and calendar", "Core follow-up automations", "Onboarding and training"] },
  { n: "Growth System", for: "Winning more owners", Icon: TrendingUp, items: ["Everything in Foundation", "Lead generation campaigns", "Funnels and tracking", "Reputation and nurture workflows"], featured: true },
  { n: "Scale & Automate", for: "Complex operations", Icon: Layers, items: ["Everything in Growth", "Custom n8n integrations", "AI voice agent options", "Advanced reporting"] },
];

export default function Page() {
  return (
    <>
      <PageHero variant="split" crumbs={[{ label: "Pricing" }]} eyebrow="Pricing" title="Priced around your scope, not a sticker." lead="Property management companies differ widely. We quote after understanding your portfolio, tools and goals." image={{ src: "/propertymanagementgrowth360/images/owner-signing-management-agreement.webp", alt: "Property owner signing a management agreement across the table from a manager" }} secondary={{ label: "Common questions", href: "/faqs" }} />
      <Section eyebrow="Plans" title="Three starting points" intro="Final scope and pricing are confirmed in a written proposal.">
        <ul data-stagger-group className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:py-4">
          {PLANS.map(({ n, for: audience, items, featured, Icon }) => (
            <li
              key={n}
              data-stagger
              className={`group relative isolate flex flex-col overflow-hidden rounded-3xl border p-7 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1.5 sm:p-8 ${
                featured
                  ? "border-emerald-500 bg-gradient-to-b from-navy-800 to-navy-950 text-white shadow-[0_40px_70px_-35px_rgba(16,185,129,0.65)] lg:-my-4 lg:py-12"
                  : "border-slate-200 bg-white shadow-[0_1px_2px_rgba(11,22,40,0.05)] hover:border-emerald-500/50 hover:shadow-[0_32px_56px_-30px_rgba(11,22,40,0.4)]"
              }`}
            >
              <span className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 ${featured ? "" : "origin-left scale-x-0 transition-[scale] duration-500 group-hover:scale-x-100"}`} aria-hidden />
              {featured && <span className="pointer-events-none absolute -right-20 -top-20 -z-10 size-64 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden />}

              <div className="flex items-start justify-between gap-3">
                <span className={`grid size-14 place-items-center rounded-2xl ${featured ? "bg-emerald-500 text-navy-950" : "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-500/20"}`}>
                  <Icon className="size-6" strokeWidth={1.7} aria-hidden />
                </span>
                {featured && <span className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">Recommended</span>}
              </div>

              <p className={`mt-6 font-mono text-[11px] uppercase tracking-wider ${featured ? "text-emerald-400" : "text-emerald-700"}`}>{audience}</p>
              <h3 className="mt-2 text-2xl font-bold">{n}</h3>
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight">Custom quote</p>

              <div className={`my-7 flex-1 border-t pt-6 ${featured ? "border-white/15" : "border-slate-200"}`}>
                <ul className="space-y-3.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <span className={`grid size-5 shrink-0 place-items-center rounded-full ${featured ? "bg-emerald-500 text-navy-950" : "bg-emerald-100 text-emerald-700"}`} aria-hidden>
                        <Check className="size-3" strokeWidth={3.2} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Button href="/contact" size="lg" variant={featured ? "primary" : "secondary"} className="w-full" arrow>Request quote</Button>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="white" eyebrow="Compare" title="What each starting point covers">
        <CompareTable caption="Plan comparison" cols={["Capability", "Foundation", "Growth", "Scale"]} rows={[
          ["CRM setup and pipelines", true, true, true],
          ["Missed call text back", true, true, true],
          ["Lead generation", false, true, true],
          ["Funnels and landing pages", false, true, true],
          ["Custom n8n integrations", false, false, true],
          ["AI voice agent", false, "Optional", "Optional"],
        ]} />
      </Section>
      <Section eyebrow="Build your scope" title="Outline what you need"><ScopeBuilder /></Section>
      <Section tone="navy" grid eyebrow="Cost factors" title="What shapes a quote">
        <PointGrid dark cols={4} items={[
          { t: "Team and portfolio", d: "Users, markets and property types involved." },
          { t: "Data and migration", d: "Volume and quality of existing records." },
          { t: "Integrations", d: "Which systems connect and how accessible they are." },
          { t: "Third-party costs", d: "Ad spend, software, phone and messaging fees are separate." },
        ]} />
      </Section>
      <FaqBlock items={[
        { q: "Why aren’t prices listed?", a: "Scope varies too much for a single figure to be accurate. You’ll receive a written quote before any commitment." },
        { q: "Is there a setup fee?", a: "Any one-time implementation fees are itemized in your proposal." },
        { q: "Are there long contracts?", a: "Term and cancellation conditions are stated in your agreement. Review them before signing." },
      ]} />
      <FinalCta title="Get a quote that fits." text="A short conversation is enough to outline your scope." />
    </>
  );
}
