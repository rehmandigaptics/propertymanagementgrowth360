import Image from "next/image";
import { PageHero } from "@/components/page/PageHero";
import { FeatureRows, ImageBand, PointGrid, Related, Section, Steps } from "@/components/page/blocks";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry } from "@/lib/site";

export const metadata = pageMeta("About Us", "PropertyManagementGrowth360 provides CRM, marketing and automation solutions exclusively for property management companies.", "/about", "/propertymanagementgrowth360/images/property-management-team-planning.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="editorial" crumbs={[{ label: "About Us" }]} eyebrow="About us" title="One industry. Every part of growth." lead="We focus exclusively on property management companies — combining CRM, marketing and automation into one working system." secondary={{ label: "Our services", href: "/services" }}
        visual={
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[7fr_5fr]">
            <div className="relative h-72 overflow-hidden rounded-lg"><Image src="/propertymanagementgrowth360/images/property-management-team-planning.webp" alt="Property management team reviewing plans together around a laptop" fill priority sizes="(min-width:640px) 60vw, 100vw" className="object-cover object-[50%_15%]" /></div>
            <div className="relative h-72 overflow-hidden rounded-lg"><Image src="/propertymanagementgrowth360/images/team-planning-workshop.webp" alt="Team mapping a process with sticky notes during a workshop" fill priority sizes="(min-width:640px) 40vw, 100vw" className="object-cover object-[50%_15%]" /></div>
          </div>
        } />
      <FeatureRows rows={[
        { t: "Why we specialize", d: "Property management sales are unusual: owners compare on trust and responsiveness, and the relationship lasts years. Generic software and agencies rarely reflect that.", bullets: ["Owner-focused, not tenant-focused, acquisition", "Pipelines that match onboarding reality", "Language your clients recognize"], image: { src: "/propertymanagementgrowth360/images/property-owner-key-handover.webp", alt: "Property manager handing house keys to an owner on the front porch of a rental home" } },
        { t: "Software and people together", d: "A CRM only helps when it is configured well and used daily. We stay involved through setup, training and improvement.", bullets: ["Implementation and migration help", "Team training", "Ongoing optimization options"], image: { src: "/propertymanagementgrowth360/images/colleagues-reviewing-performance-report.webp", alt: "Two colleagues reviewing performance charts at a standing table" }, link: { href: "/services", label: "Our services" } },
      ]} />
      <Section tone="white" eyebrow="Principles" title="What you can expect from us">
        <PointGrid items={[
          { t: "Honest numbers", d: "We label sample data, avoid guarantees we cannot keep and report results as they are." },
          { t: "Your data, your business", d: "We aim for you to own your accounts and records, set out clearly in writing." },
          { t: "Simple before complex", d: "We add automation when it removes real work, not to impress." },
          { t: "Responsible messaging", d: "Consent, opt-outs and fair-housing considerations are part of the design." },
          { t: "Plain language", d: "Documentation your team can read without a developer." },
          { t: "Accessibility", d: "We work toward experiences more people can use." },
        ]} />
      </Section>
      <ImageBand src="/propertymanagementgrowth360/images/neighborhood-mixed-housing-aerial.webp" alt="Aerial view of a leafy neighborhood with homes, townhomes and apartments" title="Our aim" text="Help property managers spend less time chasing admin and more time earning and keeping owner trust." />
      <Section eyebrow="Working together" title="From first call to steady state">
        <Steps items={[
          { t: "Listen", d: "Understand how you win, serve and lose clients today." },
          { t: "Design", d: "Agree pipelines, messages, integrations and measures." },
          { t: "Build", d: "Configure and test with your team." },
          { t: "Support", d: "Review regularly and improve what matters." },
        ]} />
      </Section>
      <Related tone="white" title="Who we serve" items={["residential", "multifamily", "hoa-community"].map(industry)} />
      <FinalCta />
    </>
  );
}
