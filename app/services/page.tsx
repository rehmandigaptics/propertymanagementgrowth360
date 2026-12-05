import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { FeatureRows, Section, Steps } from "@/components/page/blocks";
import { ServiceFinder } from "@/components/widgets/main";
import { WindowFrame } from "@/components/crm/parts";
import { LeadsView } from "@/components/crm/views";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { SERVICES } from "@/lib/site";

export const metadata = pageMeta("Services for Property Management Companies", "CRM, lead generation, n8n automation, GoHighLevel, AI voice agents, websites, marketing, SEO, reputation, messaging and reporting.", "/services", "/propertymanagementgrowth360/images/colleagues-reviewing-performance-report.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="editorial" crumbs={[{ label: "Services" }]} eyebrow="Services" title="Everything around the CRM that makes it grow." lead="Start with the platform, then add the acquisition, automation and communication services your team actually needs." secondary={{ label: "Industry solutions", href: "/solutions" }} visual={<ServiceFinder />} />
      <FeatureRows tone="white" rows={[{ t: "Property Management CRM — the core", d: "Every service feeds one source of truth for owner relationships, communication and sales activity.", bullets: ["Owner pipelines and contact records", "Follow-ups, scheduling and inbox", "Reporting that connects marketing to clients"], media: <WindowFrame title="crm / owner-leads · sample data"><LeadsView /></WindowFrame>, link: { href: "/crm-platform", label: "Explore the CRM platform" } }]} />
      <Section eyebrow="All services" title="Ten ways to move the pipeline">
        {/* The first and last cards are double width so the three-column grid has no gaps. */}
        <ul data-stagger-group className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ href, title, short, img, Icon }, i) => {
            const wide = i === 0 || i === SERVICES.length - 1;
            return (
              <li key={href} data-stagger className={wide ? "lg:col-span-2" : ""}>
                <Link href={href} className="group relative isolate flex h-80 flex-col justify-end overflow-hidden rounded-3xl bg-navy-900 p-6 text-white ring-1 ring-navy-900/10 transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_32px_56px_-28px_rgba(11,22,40,0.65)] xl:h-[22rem] xl:p-7">
                  <Image src={`/propertymanagementgrowth360/images/${img}.webp`} alt="" fill sizes={wide ? "(min-width:1024px) 66vw, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"} className={`-z-20 object-cover transition-transform duration-700 group-hover:scale-105 ${i === 0 ? "object-[50%_15%]" : ""}`} />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/65 via-45% to-navy-950/5" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 transition-[scale] duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" aria-hidden />

                  <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-2xl bg-white text-navy-900 shadow-lg transition-colors duration-300 group-hover:bg-emerald-500">
                    <Icon className="size-5" strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-navy-950/55 px-3 py-1 font-mono text-[11px] backdrop-blur-md" aria-hidden>{String(i + 1).padStart(2, "0")}</span>

                  <span className="flex items-end justify-between gap-4">
                    <span>
                      <span className={`block text-balance font-display font-bold leading-tight ${wide ? "text-2xl xl:text-3xl" : "text-xl xl:text-2xl"}`}>{title}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-slate-300">{short}</span>
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-colors duration-300 group-hover:border-emerald-500 group-hover:bg-emerald-500 group-hover:text-navy-950">
                      <ArrowUpRight className="size-5 transition-[rotate] duration-300 group-hover:rotate-45" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section tone="navy" grid eyebrow="Engagement" title="How we work together">
        <Steps dark items={[
          { t: "Discover", d: "Your portfolio, goals, tools and current bottlenecks." },
          { t: "Scope", d: "A clear plan and quote for the services that fit." },
          { t: "Implement", d: "Configure, build, test and train." },
          { t: "Improve", d: "Review results and adjust together." },
        ]} />
      </Section>
      <FinalCta title="Not sure where to start?" text="Tell us your biggest bottleneck and we’ll suggest the first step." />
    </>
  );
}
