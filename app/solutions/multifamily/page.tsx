import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, FeatureRows, Related, Section, Showcase, PointGrid } from "@/components/page/blocks";
import { FlowStrip } from "@/components/widgets/shared";
import { PortfolioPlanner } from "@/components/widgets/industries";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry, service } from "@/lib/site";

export const metadata = pageMeta("Multifamily Property Management CRM", "Win apartment portfolios with structured pipelines, centralized communication and owner reporting workflows.", "/solutions/multifamily", "/propertymanagementgrowth360/images/multifamily-apartment-courtyard.webp");

export default function Page() {
  return (
    <>
      <PageHero image={{ src: "/propertymanagementgrowth360/images/multifamily-leasing-plan-review.webp", alt: "Leasing manager reviewing apartment community plans with a developer" }} crumbs={[{ label: "Solutions", href: "/solutions" }, { label: "Multifamily" }]} eyebrow="Multifamily property management" title="Win communities, then scale the way you serve them." lead="Larger portfolios bring bigger opportunities and more moving parts. Structure your acquisition and handover before volume arrives." secondary={{ label: "n8n automation", href: "/services/n8n-automation" }} />
      <Section eyebrow="Operating reality" title="Where multifamily growth strains a team">
        <PointGrid items={[
          { t: "Takeover pressure", d: "Transitions have hard dates, many documents and several parties." },
          { t: "Reporting expectations", d: "Owners and lenders expect consistent, timely communication." },
          { t: "Regional coordination", d: "Handoffs between business development and operations must be clean." },
        ]} />
      </Section>
      <Showcase tone="white" eyebrow="Plan your setup" title="Match the system to your portfolio" intro="Move the slider to see how a configuration might grow with the size of portfolios you pursue." bullets={["Start with essentials and add structure", "Role-based access as teams expand", "Integration planning with your PM software"]}>
        <PortfolioPlanner />
      </Showcase>
      <Section tone="navy" grid eyebrow="Takeover workflow" title="A transition that doesn’t rely on heroics">
        <FlowStrip name="community-takeover" nodes={[
          { kind: "Won", t: "Deal closed", d: "Opportunity moves to transition." },
          { kind: "Create", t: "Checklist generated", d: "Tasks by role with due dates." },
          { kind: "Collect", t: "Document requests", d: "Rent roll, contracts, access." },
          { kind: "Notify", t: "Resident notices", d: "Approved templates scheduled." },
          { kind: "Report", t: "First owner update", d: "Progress summary delivered." },
        ]} />
      </Section>
      <FeatureRows rows={[
        { t: "Business development with memory", d: "Developers and owners return with new projects. Keep the relationship warm between deals.", bullets: ["Developer and owner nurture tracks", "Pipeline view by market", "Notes and history on every contact"], image: { src: "/propertymanagementgrowth360/images/multifamily-apartment-courtyard.webp", alt: "Multifamily apartment community around a landscaped courtyard" }, link: { href: "/crm-platform", label: "See the CRM" } },
        { t: "Owner visibility without extra work", d: "Automate the collection and delivery of routine updates where your systems allow.", bullets: ["Scheduled summaries", "Exception alerts", "Consistent format across properties"], image: { src: "/propertymanagementgrowth360/images/crm-dashboard-device-mockup.webp", alt: "CRM dashboard shown across a laptop, tablet and phone" } },
      ]} />
      <FaqBlock items={[
        { q: "Does this replace leasing software?", a: "No. It complements your property management and leasing systems with owner-focused sales and communication." },
        { q: "Can you integrate with our PM platform?", a: "Possibly, depending on its API or export options. We assess this before committing." },
        { q: "Can we separate regions?", a: "Yes, through pipelines, tags and user permissions." },
      ]} />
      <Related title="Services for multifamily teams" items={["n8n-automation", "reporting-analytics", "reputation-management"].map(service)} />
      <Related tone="white" title="Other property types" items={["residential", "commercial", "real-estate-investors"].map(industry)} />
      <FinalCta title="Prepare for your next portfolio." text="See how a takeover checklist and pipeline would work for you." />
    </>
  );
}
