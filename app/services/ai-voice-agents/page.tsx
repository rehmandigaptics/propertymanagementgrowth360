import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, PointGrid, Related, Section, Showcase } from "@/components/page/blocks";
import { FlowStrip } from "@/components/widgets/shared";
import { CallSimulator } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("AI Receptionist & Voice Agents", "AI receptionist and voice agents that answer property management inquiries, capture lead details and help book appointments.", "/services/ai-voice-agents", "/propertymanagementgrowth360/images/after-hours-reception-phone.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="photo" image={{ src: "/propertymanagementgrowth360/images/after-hours-reception-phone.webp", alt: "Office reception phone lit at night with city lights beyond", position: "object-[70%_center]" }} crumbs={[{ label: "Services", href: "/services" }, { label: "AI Receptionist & Voice Agents" }]} eyebrow="AI receptionist" title="Every call answered, even after the office closes." lead="A voice agent that greets callers, answers common questions, records what matters and offers appointment times — then hands off to your people." secondary={{ label: "See missed call text back", href: "/crm-platform#explore" }} />
      <Showcase eyebrow="Hear the flow" title="A conversation that ends with a booked call" intro="Play the example to see what a caller experiences and what lands in your CRM." bullets={["Greets with your company name and approved wording", "Distinguishes owners, residents and vendors", "Collects units, location and reason for calling", "Offers real calendar slots when connected to your calendar"]}>
        <CallSimulator />
      </Showcase>
      <Section tone="navy" grid eyebrow="Call handling" title="Routing rules you control">
        <FlowStrip name="inbound-call-routing" nodes={[
          { kind: "Call", t: "Incoming call", d: "After hours, overflow or all calls." },
          { kind: "Identify", t: "Who is calling?", d: "Owner, resident, vendor or other." },
          { kind: "Act", t: "Answer or capture", d: "Approved answers; details saved." },
          { kind: "Escalate", t: "Human hand-off", d: "Urgent or complex calls go to staff." },
        ]} />
      </Section>
      <Section tone="white" eyebrow="Guardrails" title="Helpful, and honest about its limits">
        <PointGrid cols={4} items={[
          { t: "Clear disclosure", d: "Callers can be told they are speaking with an automated assistant." },
          { t: "Emergency escalation", d: "Defined situations go straight to your on-call process." },
          { t: "Approved knowledge", d: "Answers are limited to information you provide and review." },
          { t: "Reviewable records", d: "Summaries help your team check quality and improve scripts." },
        ]} />
        <p className="mt-8 max-w-3xl text-sm text-slate-500">Call recording and automated calling are regulated. Requirements vary by location and should be reviewed with your legal advisor. Fair-housing obligations apply to automated conversations too.</p>
      </Section>
      <FaqBlock tone="paper" items={[
        { q: "Will it replace our staff?", a: "No. It covers gaps such as after-hours and overflow calls and gives your team better information when they follow up." },
        { q: "What about maintenance emergencies?", a: "Emergency handling must be defined with you and tested. The agent should escalate, not troubleshoot dangerous situations." },
        { q: "Can it book appointments?", a: "Yes, where it is connected to a supported calendar with availability rules." },
      ]} />
      <Related tone="white" title="Related services" items={["email-sms-marketing", "gohighlevel", "lead-generation"].map(service)} />
      <FinalCta title="Stop losing owners to voicemail." text="We’ll walk through a call script for your company in a demo." />
    </>
  );
}
