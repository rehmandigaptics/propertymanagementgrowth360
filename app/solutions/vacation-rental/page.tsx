import { Camera, KeyRound, MessageCircle, Star } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, FeatureRows, PointGrid, Related, Section, Showcase } from "@/components/page/blocks";
import { SeasonPlanner } from "@/components/widgets/industries";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry, service } from "@/lib/site";

export const metadata = pageMeta("Vacation Rental Management CRM & Marketing", "Attract short-term rental owners and automate onboarding, communication and review requests.", "/solutions/vacation-rental", "/propertymanagementgrowth360/images/coastal-vacation-rental-deck.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="photo" image={{ src: "/propertymanagementgrowth360/images/coastal-vacation-rental-deck.webp", alt: "Coastal vacation rental deck overlooking the ocean at sunset" }} crumbs={[{ label: "Solutions", href: "/solutions" }, { label: "Vacation Rental" }]} eyebrow="Vacation rental management" title="Sign owners before the season, not during it." lead="Short-term rental owners want confidence their home will be cared for and booked. Time your outreach and onboarding to the calendar." secondary={{ label: "Digital marketing", href: "/services/digital-marketing" }} />
      <Showcase eyebrow="Seasonality" title="Your marketing should have seasons too" intro="Switch seasons to see how focus and automation shift through the year." bullets={["Plan campaigns ahead of demand", "Prioritize speed when volume peaks", "Use quiet months to retain and refer"]}>
        <SeasonPlanner />
      </Showcase>
      <Section tone="navy" grid eyebrow="Owner experience" title="Moments that decide whether an owner stays">
        <PointGrid dark cols={4} items={[
          { Icon: KeyRound, t: "Handover", d: "Collect access details, house rules and preferences in order." },
          { Icon: Camera, t: "Listing readiness", d: "Track photos, descriptions and supply checklists." },
          { Icon: MessageCircle, t: "Updates", d: "Keep owners informed without them having to ask." },
          { Icon: Star, t: "Reviews", d: "Request feedback after stays and respond promptly." },
        ]} />
      </Section>
      <FeatureRows tone="white" rows={[
        { t: "Reach second-home owners", d: "Many are far from the property and research online before calling.", bullets: ["Destination-specific landing pages", "Search and social campaigns", "Fast follow-up across time zones"], image: { src: "/propertymanagementgrowth360/images/vacation-rental-host-preparing-home.webp", alt: "Vacation rental host preparing fresh linens in a bright beach house" }, link: { href: "/services/website-funnel-development", label: "Websites & funnels" } },
        { t: "Answer when you can’t", d: "Calls arrive at all hours. Missed call text back and a voice agent keep owners and guests from waiting.", bullets: ["After-hours capture", "Urgent-issue escalation", "Notes saved to the contact"], image: { src: "/propertymanagementgrowth360/images/vacation-guest-arrival-keypad.webp", alt: "Guest checking a phone at the lit door of a vacation rental in the evening" }, link: { href: "/services/ai-voice-agents", label: "AI voice agents" } },
      ]} />
      <FaqBlock items={[
        { q: "Is this a booking or channel manager?", a: "No. It complements your booking tools with owner acquisition, communication and follow-up." },
        { q: "Can you connect to our booking system?", a: "It depends on the system’s API or integrations. We confirm feasibility during discovery." },
        { q: "Can guest and owner messages be separated?", a: "Yes, with separate pipelines, tags and routing." },
      ]} />
      <Related title="Services for vacation rental managers" items={["digital-marketing", "ai-voice-agents", "reputation-management"].map(service)} />
      <Related tone="white" title="Other property types" items={["residential", "real-estate-investors", "hoa-community"].map(industry)} />
      <FinalCta title="Be fully booked with owners." text="See a seasonal plan and onboarding flow for your market." />
    </>
  );
}
