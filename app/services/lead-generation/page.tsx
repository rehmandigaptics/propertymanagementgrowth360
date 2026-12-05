import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, FeatureRows, PointGrid, Related, Section } from "@/components/page/blocks";
import { FlowStrip } from "@/components/widgets/shared";
import { ChannelFunnel } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("Property Owner Lead Generation", "Lead generation for property management companies: attract rental owners, landlords and investors and track every inquiry to its source.", "/services/lead-generation", "/propertymanagementgrowth360/images/advisor-meeting-property-owners.webp");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Services", href: "/services" }, { label: "Lead Generation" }]} eyebrow="Property owner acquisition" title="Fill your pipeline with owners, not tenants." lead="Targeted campaigns that reach landlords, rental owners and investors — with every inquiry captured, tagged and followed up inside your CRM." visual={<ChannelFunnel />} secondary={{ label: "See the CRM behind it", href: "/crm-platform" }} />
      <FeatureRows rows={[
        { t: "Know exactly who you want to manage", d: "Good lead generation starts with a clear owner profile. We define property types, areas and portfolio sizes before spending anything.", bullets: ["Ideal-owner profile and service-area map", "Offers such as a rental analysis or management review", "Exclusions that keep tenant inquiries out of owner campaigns"], image: { src: "/propertymanagementgrowth360/images/advisor-meeting-property-owners.webp", alt: "Property management advisor meeting two property owners at their kitchen table" } },
        { t: "Capture and respond while interest is high", d: "Forms, calls and ad lead forms land in one pipeline, and the first reply goes out automatically.", bullets: ["Source and campaign recorded on every contact", "Instant text and email with a booking link", "Assignment and reminders so nobody sits unanswered"], image: { src: "/propertymanagementgrowth360/images/owner-phone-reviewing-paperwork.webp", alt: "Property owner on a phone call while reviewing rental paperwork" }, link: { href: "/services/email-sms-marketing", label: "Email & SMS nurture" } },
      ]} />
      <Section tone="white" eyebrow="Channels" title="A mix chosen for your market">
        <PointGrid items={[
          { t: "Search advertising", d: "Reach owners at the moment they search for management help in your area." },
          { t: "Social advertising", d: "Introduce your company to landlords who have not started comparing yet." },
          { t: "Local SEO", d: "Earn organic visibility for the neighbourhoods and property types you serve." },
          { t: "Landing pages", d: "Focused pages with one clear next step, built for owners rather than tenants." },
          { t: "Referral programs", d: "Structured follow-up with agents, vendors and current clients." },
          { t: "Database reactivation", d: "Re-engage old inquiries that never signed, with relevant and permission-based messages." },
        ]} />
      </Section>
      <Section tone="navy" grid eyebrow="From click to conversation" title="What happens to every owner inquiry">
        <FlowStrip name="owner-inquiry" nodes={[
          { kind: "Trigger", t: "Owner submits form", d: "From an ad, search result or referral link." },
          { kind: "CRM", t: "Contact created", d: "Source, campaign and property details saved." },
          { kind: "Message", t: "Instant reply", d: "Text and email with available call times." },
          { kind: "Task", t: "Specialist assigned", d: "Reminder if there is no booking." },
          { kind: "Report", t: "Outcome tracked", d: "Booked, proposed, signed or nurtured." },
        ]} />
      </Section>
      <FaqBlock items={[
        { q: "Do you guarantee a number of leads?", a: "No. Results depend on your market, budget, offer and response process. We agree what to measure and report it transparently." },
        { q: "Who owns the ad accounts and data?", a: "We recommend that ad accounts and CRM data belong to your company. This is confirmed in your service agreement." },
        { q: "Is ad spend included?", a: "Ad spend is a separate cost paid to the ad platform. It is scoped with you before launch." },
      ]} />
      <Related title="Services that work with lead generation" items={["digital-marketing", "seo", "website-funnel-development"].map(service)} />
      <FinalCta title="Ready to hear from more property owners?" text="Contact us and we’ll map an acquisition plan to your portfolio goals." />
    </>
  );
}
