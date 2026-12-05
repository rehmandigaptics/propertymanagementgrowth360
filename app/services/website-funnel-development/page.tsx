import Image from "next/image";
import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, FeatureRows, Related, Section, Steps } from "@/components/page/blocks";
import { FunnelPreview } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("Website & Funnel Development", "High-converting property management websites, landing pages and lead capture funnels connected to your CRM.", "/services/website-funnel-development", "/propertymanagementgrowth360/images/property-website-laptop-phone-mockup.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="editorial" crumbs={[{ label: "Services", href: "/services" }, { label: "Website & Funnel Development" }]} eyebrow="Websites & funnels" title="A website that speaks to owners first." lead="Most management sites are built for tenants. We design pages that persuade property owners — and make the next step obvious." visual={<div className="mx-auto max-w-4xl"><FunnelPreview /></div>} secondary={{ label: "SEO services", href: "/services/seo" }} />
      <FeatureRows tone="white" rows={[
        { t: "Pages with one job each", d: "Separate paths for owners, residents and boards keep messages relevant.", bullets: ["Owner-focused home and service pages", "Rental analysis and consultation funnels", "Service-area pages with genuine local detail"], image: { src: "/propertymanagementgrowth360/images/website-wireframe-sketching.webp", alt: "Two designers sketching website wireframes on a wooden table" } },
        { t: "Fast, accessible and mobile-ready", d: "Owners often arrive from a phone. Performance and readability are designed in.", bullets: ["Responsive layouts and optimized images", "Keyboard-friendly forms with clear errors", "Semantic structure that search engines understand"], image: { src: "/propertymanagementgrowth360/images/property-website-laptop-phone-mockup.webp", alt: "Property management website shown on a laptop and a phone" } },
      ]} />
      <Section eyebrow="Process" title="Design to launch">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[6fr_5fr]">
          <Steps vertical items={[
            { t: "Messaging", d: "Clarify who you serve, what you do differently and what proof you can truthfully show." },
            { t: "Wireframes", d: "Agree structure and calls to action before visual design." },
            { t: "Design & build", d: "Develop responsive pages and connect forms to your CRM." },
            { t: "Launch & improve", d: "Test, redirect old URLs, then refine from real behaviour." },
          ]} />
          <div data-reveal="mask" className="relative min-h-72 overflow-hidden rounded-lg">
            <Image src="/propertymanagementgrowth360/images/single-family-rental-home.webp" alt="Contemporary single-family rental home with a landscaped front lawn" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>
      <FaqBlock items={[
        { q: "Do we need a full rebuild?", a: "Not always. A focused landing page or funnel can be added to an existing site first." },
        { q: "Can you keep our listings and portals?", a: "Usually yes. Existing listing widgets and resident or owner portals can remain linked or embedded where the provider supports it." },
        { q: "Who owns the website?", a: "Ownership and hosting terms are set out in your agreement before work begins." },
      ]} />
      <Related title="Drive traffic to it" items={["seo", "digital-marketing", "lead-generation"].map(service)} />
      <FinalCta title="Is your website winning owners?" text="We’ll review your current owner journey and show where it can improve." />
    </>
  );
}
