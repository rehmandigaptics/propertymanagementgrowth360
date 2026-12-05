import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, FeatureRows, Related, Section, Steps } from "@/components/page/blocks";
import { InvestorBook } from "@/components/widgets/industries";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry, service } from "@/lib/site";

export const metadata = pageMeta("CRM for Serving Real Estate Investors", "Attract and serve investor clients with fast responses, deal-stage tracking and transparent reporting.", "/solutions/real-estate-investors", "/propertymanagementgrowth360/images/real-estate-investor-rooftop.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="editorial" crumbs={[{ label: "Solutions", href: "/solutions" }, { label: "Real Estate Investors" }]} eyebrow="Investor clients" title="Be the manager investors bring their next deal to." lead="Investors expect speed, numbers and consistency. Track their goals and show up when they acquire." secondary={{ label: "Reporting & analytics", href: "/services/reporting-analytics" }} />
      <Section eyebrow="Client book" title="Know what each investor is trying to do">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[6fr_5fr]">
          <div data-reveal="left" className="min-w-0"><InvestorBook /></div>
          <div data-reveal="right">
            <Steps vertical items={[
              { t: "Capture the thesis", d: "Record asset type, markets, strategy and timeline." },
              { t: "Support acquisitions", d: "Offer rental estimates and management plans during due diligence." },
              { t: "Take over cleanly", d: "Run a checklist from closing to first rent collection." },
              { t: "Report and expand", d: "Share consistent updates and stay ready for the next purchase." },
            ]} />
          </div>
        </div>
      </Section>
      <FeatureRows tone="navy" rows={[{ t: "Speak the investor’s language", d: "Marketing that leads with operations, reporting and risk control resonates with portfolio owners.", bullets: ["Content for acquisition and turnaround scenarios", "Targeted campaigns and referral partnerships", "Segmented nurture by strategy"], image: { src: "/propertymanagementgrowth360/images/real-estate-investor-rooftop.webp", alt: "Real estate investor reviewing a tablet on a rooftop above residential buildings" }, link: { href: "/services/lead-generation", label: "Lead generation" } }]} />
      <Section tone="white" eyebrow="Segments" title="Different investors, different follow-up">
        <CompareTable caption="Investor segments and follow-up" cols={["Segment", "Cares most about", "Useful cadence"]} rows={[
          ["Out-of-state owner", "Communication and trust", "Regular updates"],
          ["Active acquirer", "Speed on estimates", "Same-day response"],
          ["Passive holder", "Predictability", "Periodic summaries"],
          ["Institutional", "Reporting standards", "Scheduled reviews"],
        ]} />
      </Section>
      <FaqBlock tone="paper" items={[
        { q: "Do you provide investment advice?", a: "No. We provide CRM, marketing and automation services to property management companies, not investment advice." },
        { q: "Can we segment investors by strategy?", a: "Yes, with custom fields and tags that drive different follow-ups." },
        { q: "Can reporting be shared with partners?", a: "Summaries can be scheduled where the underlying data is available." },
      ]} />
      <Related tone="white" title="Services for investor-focused managers" items={["lead-generation", "reporting-analytics", "n8n-automation"].map(service)} />
      <Related title="Other property types" items={["residential", "multifamily", "commercial"].map(industry)} />
      <FinalCta title="Earn the next acquisition." text="See how investor goals and follow-ups are tracked." />
    </>
  );
}
