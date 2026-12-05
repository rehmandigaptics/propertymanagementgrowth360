import Image from "next/image";
import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, ImageBand, Related, Section, Showcase } from "@/components/page/blocks";
import { FlowStrip } from "@/components/widgets/shared";
import { ReviewDesk } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("Reputation Management", "Automate review requests, monitor feedback and respond consistently to strengthen your property management company’s credibility.", "/services/reputation-management", "/propertymanagementgrowth360/images/resident-greeting-property-manager.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="center" crumbs={[{ label: "Services", href: "/services" }, { label: "Reputation Management" }]} eyebrow="Reputation management" title="Let your good work show up in reviews." lead="Ask at the right moment, respond with care and spot problems early — across owners, residents and boards." visual={<div className="relative aspect-[21/9] overflow-hidden rounded-lg"><Image src="/propertymanagementgrowth360/images/resident-greeting-property-manager.webp" alt="Resident smiling and shaking hands with a property manager at an apartment door" fill priority sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" /></div>} secondary={{ label: "See it in the CRM", href: "/crm-platform#explore" }} />
      <Section eyebrow="Request flow" title="The right moment, asked the same way">
        <FlowStrip name="review-request" nodes={[
          { kind: "Milestone", t: "Positive moment", d: "Onboarding complete, repair closed or lease signed." },
          { kind: "Wait", t: "Short delay", d: "Give people time to experience the result." },
          { kind: "Message", t: "Friendly request", d: "Text or email with a direct review link." },
          { kind: "Monitor", t: "Review arrives", d: "Your team is alerted to respond." },
          { kind: "Learn", t: "Spot patterns", d: "Recurring feedback informs operations." },
        ]} />
      </Section>
      <Showcase tone="white" eyebrow="Respond" title="A reply desk for your team" intro="Select an example review to see a suggested response your team can edit." bullets={["Monitor supported review platforms in one view", "Drafts in your tone, approved by a person", "Escalate serious concerns privately", "Never disclose resident or owner details in public replies"]}>
        <ReviewDesk />
      </Showcase>
      <ImageBand align="right" src="/propertymanagementgrowth360/images/property-owner-key-handover.webp" alt="Property manager handing house keys to an owner on the front porch of a rental home" title="Honest reviews only." text="We ask everyone consistently. We do not write fake reviews, offer incentives that break platform rules or filter unhappy people out of being asked." />
      <FaqBlock tone="paper" items={[
        { q: "Can you remove a negative review?", a: "We cannot guarantee removal. Reviews that violate a platform’s policy can be reported for the platform to decide." },
        { q: "Who writes the replies?", a: "We can suggest drafts; your team approves what gets posted." },
        { q: "Which platforms are covered?", a: "Coverage depends on the tools in your setup and each platform’s access rules. We confirm during scoping." },
      ]} />
      <Related tone="white" title="Related services" items={["email-sms-marketing", "seo", "reporting-analytics"].map(service)} />
      <FinalCta title="Build a reputation owners can check." text="See how review requests fit into your existing process." />
    </>
  );
}
