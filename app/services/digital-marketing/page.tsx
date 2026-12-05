import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, Related, Section, Showcase, Steps } from "@/components/page/blocks";
import { CampaignBoard } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("Digital Marketing for Property Managers", "Google Ads, Meta Ads and targeted marketing campaigns that reach rental property owners, tracked through your CRM.", "/services/digital-marketing", "/propertymanagementgrowth360/images/social-ad-smartphone.webp");

export default function Page() {
  return (
    <>
      <PageHero image={{ src: "/propertymanagementgrowth360/images/social-ad-smartphone.webp", alt: "Hands holding a phone showing a property advertisement" }} crumbs={[{ label: "Services", href: "/services" }, { label: "Digital Marketing" }]} eyebrow="Paid & targeted marketing" title="Marketing measured in owner conversations." lead="Campaigns across Google, Meta and retargeting, connected to your pipeline so you can see which spend leads to real opportunities." secondary={{ label: "How we report", href: "/services/reporting-analytics" }} />
      <Showcase flip eyebrow="Campaigns" title="Different intent needs a different message" intro="Switch between campaign types to see how objective, targeting and copy change." bullets={["Owner-only messaging and negative keywords", "Dedicated landing page for each campaign", "Call and form tracking back to source", "Budget agreed and visible to you"]}>
        <CampaignBoard />
      </Showcase>
      <Section tone="white" eyebrow="Channel guide" title="What each channel is good for">
        <CompareTable caption="Marketing channel comparison" cols={["Consideration", "Google Ads", "Meta Ads", "Retargeting"]} rows={[
          ["Reaches active searchers", true, false, false],
          ["Builds awareness", false, true, true],
          ["Needs strong creative", false, true, true],
          ["Requires existing traffic", false, false, true],
          ["Best first measure", "Qualified calls", "Qualified lead forms", "Return bookings"],
        ]} />
        <p className="mt-4 text-xs text-slate-500">Housing-related ads may be subject to platform special-category rules that restrict targeting. Campaigns are set up to follow them.</p>
      </Section>
      <Section tone="navy" grid eyebrow="Cycle" title="A monthly rhythm, not set-and-forget">
        <Steps dark items={[
          { t: "Plan", d: "Choose offers, areas, budget and the measure of success." },
          { t: "Launch", d: "Publish ads and landing pages with tracking verified." },
          { t: "Review", d: "Look at lead quality with your team, not just click volume." },
          { t: "Adjust", d: "Move budget and creative toward what produces conversations." },
        ]} />
      </Section>
      <FaqBlock tone="paper" items={[
        { q: "How much should we spend on ads?", a: "It depends on your market and goals. We discuss a test budget during scoping and do not publish one-size figures." },
        { q: "How soon will we see results?", a: "Paid ads can generate traffic quickly, but learning what converts takes time. No timeline or result is guaranteed." },
        { q: "Can you work with our current marketing staff?", a: "Yes. We can handle specific channels or support your team’s existing plan." },
      ]} />
      <Related tone="white" title="Strengthen your campaigns" items={["website-funnel-development", "seo", "reporting-analytics"].map(service)} />
      <FinalCta title="Put your marketing budget to work." text="Walk through a campaign plan for your service area." />
    </>
  );
}
