import Image from "next/image";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const CARDS = [
  { t: "Residential Property Management", d: "Nurture single-family and small-portfolio owners from first inquiry to signed agreement.", img: "single-family-rental-home", alt: "Contemporary single-family rental home with a landscaped front lawn", span: "lg:col-span-4" },
  { t: "Commercial Property Management", d: "Track longer sales cycles, decision-makers and proposals for office, retail and industrial assets.", img: "commercial-office-building-plaza", alt: "Modern glass and stone commercial office building with a landscaped plaza", span: "lg:col-span-4" },
  { t: "Multifamily Property Management", d: "Win larger portfolios with structured pipelines and owner reporting workflows.", img: "multifamily-apartment-courtyard", alt: "Multifamily apartment community around a landscaped courtyard", span: "lg:col-span-4" },
  { t: "HOA & Community Management", d: "Manage board relationships, bids and renewals with clear follow-up cadences.", img: "townhome-community-clubhouse", alt: "Townhome community with a shared clubhouse and pool", span: "lg:col-span-4" },
  { t: "Vacation Rental Management", d: "Capture owners of short-term rentals and automate onboarding and review requests.", img: "coastal-vacation-rental-deck", alt: "Coastal vacation rental deck overlooking the ocean at sunset", span: "lg:col-span-4" },
  { t: "Real Estate Investors", d: "Serve investor clients with fast responses, deal-stage tracking and transparent reporting.", img: "real-estate-investor-rooftop", alt: "Real estate investor reviewing a tablet on a rooftop above residential buildings", span: "lg:col-span-4" },
];

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="sol-title" className="bg-paper py-20 lg:py-28">
      <Reveal>
        <Container>
          <div data-reveal="up">
            <SectionHeading id="sol-title" eyebrow="Industry-specific solutions" title="Built Around the Way You Manage Properties.">
              Different portfolios sell differently. We tailor pipelines, messaging and automations to your property type.
            </SectionHeading>
          </div>
          <ul data-stagger-group className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {CARDS.map((c, i) => (
              <li key={c.t} data-stagger className={c.span}>
                <Link href={INDUSTRIES[i].href} className="group relative block h-[320px] overflow-hidden rounded-lg bg-navy-900 sm:h-[360px] lg:h-[400px]">
                  <div data-reveal="mask" className="absolute inset-0">
                    <Image
                      src={`/propertymanagementgrowth360/images/${c.img}.webp`}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent to-75%" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-balance font-display text-xl font-bold leading-tight">{c.t}</h3>
                        <div className="grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100">
                          <p className="mt-2 max-w-sm overflow-hidden text-sm leading-relaxed text-slate-200 lg:mt-0 lg:group-hover:mt-2 lg:group-focus-visible:mt-2">{c.d}</p>
                        </div>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-emerald-500 group-hover:text-navy-950">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
