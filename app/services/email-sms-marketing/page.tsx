import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, PointGrid, Related, Section, SplitList } from "@/components/page/blocks";
import { SequencePreview } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("Email & SMS Marketing", "Nurture property owner leads with personalized, permission-based email and SMS campaigns and automated follow-ups.", "/services/email-sms-marketing", "/propertymanagementgrowth360/images/property-owner-reading-message.webp");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Services", href: "/services" }, { label: "Email & SMS Marketing" }]} eyebrow="Nurture & follow-up" title="Stay in touch until the owner is ready." lead="Many owners decide weeks after first asking. Thoughtful sequences keep you present without your team chasing every thread." visual={<SequencePreview />} secondary={{ label: "Lead generation", href: "/services/lead-generation" }} />
      <Section eyebrow="Campaign types" title="Messages with a purpose">
        <PointGrid items={[
          { t: "New inquiry follow-up", d: "Fast, helpful first touches with an easy way to book." },
          { t: "Long-term nurture", d: "Occasional, useful guidance for owners who are not ready yet." },
          { t: "Proposal follow-up", d: "Reminders that stop the moment someone replies." },
          { t: "Onboarding series", d: "Set expectations and collect documents in order." },
          { t: "Owner newsletters", d: "Market notes and service updates for current clients." },
          { t: "Win-back", d: "Respectful re-engagement of past inquiries." },
        ]} />
      </Section>
      <Section tone="white" eyebrow="Channel choice" title="Email or text?">
        <CompareTable caption="Email compared with SMS" cols={["Use", "Email", "SMS"]} rows={[
          ["Detailed explanations", true, false],
          ["Time-sensitive reminders", false, true],
          ["Documents and links", true, "Short links"],
          ["Two-way quick replies", "Sometimes", true],
          ["Consent required", true, true],
        ]} />
      </Section>
      <SplitList tone="navy" eyebrow="Compliance" title="Permission first" intro="Messaging rules are strict, and respecting them protects your sender reputation. Confirm specifics with your legal advisor." items={[
        { t: "Documented opt-in", d: "Capture how and when someone agreed to be contacted." },
        { t: "Easy opt-out", d: "Every message path honours unsubscribe and STOP requests." },
        { t: "Sender registration", d: "Business texting may require carrier registration before sending." },
        { t: "Sensible frequency", d: "Quiet hours and caps so messages remain welcome." },
      ]} />
      <FaqBlock tone="paper" items={[
        { q: "Can you import our existing list?", a: "Yes, after confirming the contacts have appropriate permission. Purchased lists are not recommended." },
        { q: "Do sequences stop when someone replies?", a: "They are configured to pause or exit when a person replies, books or opts out." },
        { q: "Who writes the messages?", a: "We draft them and your team approves tone and facts before anything is activated." },
      ]} />
      <Related tone="white" title="Related services" items={["gohighlevel", "reputation-management", "ai-voice-agents"].map(service)} />
      <FinalCta title="Never drop a warm lead again." text="See a follow-up sequence mapped to your sales process." />
    </>
  );
}
