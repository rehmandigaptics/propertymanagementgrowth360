import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { CompareTable, ImageBand, Section } from "@/components/page/blocks";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { INDUSTRIES } from "@/lib/site";

export const metadata = pageMeta("Industry Solutions", "CRM and growth solutions for residential, commercial, multifamily, HOA, vacation rental and investor-focused property managers.", "/solutions", "/propertymanagementgrowth360/images/neighborhood-mixed-housing-aerial.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="photo" image={{ src: "/propertymanagementgrowth360/images/neighborhood-mixed-housing-aerial.webp", alt: "Aerial view of a leafy neighborhood with homes, townhomes and apartments" }} crumbs={[{ label: "Solutions" }]} eyebrow="Industry solutions" title="Built around the properties you manage." lead="Different portfolios mean different buyers, cycles and conversations. Choose your focus." secondary={{ label: "All services", href: "/services" }} />
      <Section eyebrow="Property types" title="Choose your solution">
        <ul data-stagger-group className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {INDUSTRIES.map((s) => (
            <li key={s.href} data-stagger>
              <Link href={s.href} className="group relative flex h-72 items-end overflow-hidden rounded-lg bg-navy-900 text-white">
                <Image src={`/propertymanagementgrowth360/images/${s.img}.webp`} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" aria-hidden />
                <span className="relative flex w-full items-end justify-between gap-4 p-6">
                  <span><span className="block font-display text-2xl font-bold">{s.title}</span><span className="mt-1 block text-sm text-slate-300">{s.short}</span></span>
                  <ArrowUpRight className="size-6 shrink-0 group-hover:text-emerald-400" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="white" eyebrow="Compare" title="What changes between property types">
        <CompareTable caption="Growth focus by property type" cols={["Property type", "Typical buyer", "Sales rhythm", "Priority automation"]} rows={[
          ["Residential", "Individual owner", "Quick", "Instant follow-up"],
          ["Commercial", "Several stakeholders", "Long", "Proposal reminders"],
          ["Multifamily", "Owner or developer", "Long", "Takeover checklists"],
          ["HOA & Community", "Board", "Cyclical", "Renewal alerts"],
          ["Vacation Rental", "Second-home owner", "Seasonal", "After-hours capture"],
          ["Investors", "Portfolio buyer", "Deal-driven", "Segmented nurture"],
        ]} />
      </Section>
      <ImageBand src="/propertymanagementgrowth360/images/property-management-team-planning.webp" alt="Property management team reviewing plans together around a laptop" title="Mixed portfolio? That’s normal." text="Separate pipelines and tags let one team serve several property types without mixing up the follow-up." />
      <FinalCta title="Find your fit." text="Show us your portfolio mix and we’ll map pipelines to it." />
    </>
  );
}
