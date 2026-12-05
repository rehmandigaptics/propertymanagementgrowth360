import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, FeatureRows, Related, Section, Showcase, SplitList } from "@/components/page/blocks";
import { FlowStrip } from "@/components/widgets/shared";
import { OwnerPipeline } from "@/components/widgets/industries";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry, service } from "@/lib/site";

export const metadata = pageMeta("Residential Property Management CRM & Marketing", "CRM, lead generation and automation for residential property managers winning single-family and small-portfolio owners.", "/solutions/residential", "/propertymanagementgrowth360/images/single-family-rental-home.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="photo" image={{ src: "/propertymanagementgrowth360/images/single-family-rental-home.webp", alt: "Contemporary single-family rental home with a landscaped front lawn" }} crumbs={[{ label: "Solutions", href: "/solutions" }, { label: "Residential" }]} eyebrow="Residential property management" title="Win the owner with one rental — and the one with ten." lead="Residential owners compare quickly and decide personally. Respond fast, stay helpful and make onboarding feel effortless." secondary={{ label: "Explore the CRM", href: "/crm-platform" }} />
      <SplitList eyebrow="What gets in the way" title="Small portfolios, high touch" intro="Residential growth is made of many individual conversations, and each one is easy to lose." image={{ src: "/propertymanagementgrowth360/images/property-owner-key-handover.webp", alt: "Property manager handing house keys to an owner on the front porch of a rental home" }} items={[
        { t: "Tenant calls bury owner calls", d: "Without separate routing, a prospective owner waits behind routine requests." },
        { t: "Accidental landlords need guidance", d: "First-time owners often need education before they are ready to sign." },
        { t: "Fee shopping", d: "A slow or vague proposal invites comparison on price alone." },
        { t: "Scattered onboarding", d: "Keys, agreements and inspections get tracked in separate places." },
      ]} />
      <Showcase flip eyebrow="Your pipeline" title="Every owner has a clear next step" intro="Select a stage to see who is in it and what runs automatically." bullets={["Owner pipeline separate from tenant inquiries", "Rental analysis booking and reminders", "Proposal follow-up that stops on reply", "Onboarding checklist per property"]}>
        <OwnerPipeline />
      </Showcase>
      <Section tone="navy" grid eyebrow="Example automation" title="From rental analysis request to signed agreement">
        <FlowStrip name="residential-owner" nodes={[
          { kind: "Trigger", t: "Analysis requested", d: "Owner shares address and goals." },
          { kind: "Message", t: "Confirm & book", d: "Text and email with time slots." },
          { kind: "Task", t: "Prepare analysis", d: "Assigned with a due date." },
          { kind: "Sequence", t: "Proposal follow-up", d: "Helpful touches until reply." },
          { kind: "Onboard", t: "Welcome pack", d: "Agreement and checklist sent." },
        ]} />
      </Section>
      <FeatureRows rows={[{ t: "Keep owners after you win them", d: "Retention protects growth. Consistent communication gives owners fewer reasons to leave.", bullets: ["Scheduled owner updates", "Review requests at positive moments", "Referral asks to happy clients"], image: { src: "/propertymanagementgrowth360/images/advisor-meeting-property-owners.webp", alt: "Property management advisor meeting two property owners at their kitchen table" }, link: { href: "/services/reputation-management", label: "Reputation management" } }]} />
      <FaqBlock items={[
        { q: "Is this tenant management software?", a: "No. It focuses on growing and retaining owner relationships and sits alongside your property management software." },
        { q: "Can tenant inquiries be routed elsewhere?", a: "Yes. Forms and call routing can separate residents from prospective owners." },
        { q: "Does it work for a small company?", a: "Yes. The setup can start with one pipeline and a handful of automations." },
      ]} />
      <Related title="Services for residential managers" items={["lead-generation", "email-sms-marketing", "seo"].map(service)} />
      <Related tone="white" title="Other property types" items={["multifamily", "vacation-rental", "real-estate-investors"].map(industry)} />
      <FinalCta title="Grow your residential portfolio." text="See an owner pipeline built around how you onboard homes." />
    </>
  );
}
