import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, FeatureRows, Related, Section } from "@/components/page/blocks";
import { WindowFrame } from "@/components/crm/parts";
import { AttributionView, ContactsView, FollowUpView, InboxView, PipelineView, ReputationView } from "@/components/crm/views";
import { CrmPlatform } from "@/components/sections/CrmPlatform";
import { IntegrationGrid } from "@/components/widgets/main";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("CRM Platform, Features & Integrations", "A property management CRM for owner leads, pipelines, SMS and email follow-ups, scheduling, unified inbox, attribution and reporting.", "/crm-platform", "/propertymanagementgrowth360/images/crm-dashboard-device-mockup.webp");

const frame = (path: string, view: React.ReactNode) => <WindowFrame title={`crm / ${path} · sample data`}>{view}</WindowFrame>;

export default function Page() {
  return (
    <>
      <PageHero variant="center" crumbs={[{ label: "CRM Platform" }]} eyebrow="The flagship platform" title="The CRM built around how property managers grow." lead="One system for owner leads, conversations, appointments, pipelines and reporting — so growth stops depending on memory and spreadsheets." secondary={{ label: "View plans", href: "/pricing" }} visual={<div className="text-left text-navy-900">{frame("owner-pipeline", <PipelineView />)}</div>} />
      <div id="explore"><CrmPlatform /></div>
      <div id="features">
        <FeatureRows tone="white" rows={[
          { t: "Capture and understand every owner", d: "Each inquiry becomes a complete record with property details, source and conversation history.", bullets: ["Owner lead management and contact profiles", "Custom fields for units and property type", "Timeline of every touchpoint"], media: frame("contacts", <ContactsView />) },
          { t: "Follow up without chasing", d: "Sequences, reminders and missed call text back keep conversations moving.", bullets: ["Automated SMS and email", "Appointment booking and reminders", "Stops when someone replies"], media: frame("automations", <FollowUpView />), link: { href: "/services/email-sms-marketing", label: "Email & SMS marketing" } },
          { t: "One inbox for the whole team", d: "Texts, email, social messages and calls sit together so anyone can pick up the thread.", bullets: ["Unified communication inbox", "Assignment and internal visibility", "Consistent replies"], media: frame("inbox", <InboxView />) },
          { t: "Know what produces clients", d: "Attribution shows which channels create booked calls and signed owners.", bullets: ["Lead tracking by source and campaign", "Reporting and analytics", "Pipeline value at a glance"], media: frame("attribution", <AttributionView />), link: { href: "/services/reporting-analytics", label: "Reporting & analytics" } },
          { t: "Protect your reputation", d: "Request reviews at the right time and respond quickly.", bullets: ["Automated review requests", "Feedback monitoring", "Reply workflow with human approval"], media: frame("reputation", <ReputationView />), link: { href: "/services/reputation-management", label: "Reputation management" } },
        ]} />
      </div>
      <Section id="integrations" eyebrow="Integrations" title="Fits the tools you already use">
        <IntegrationGrid />
      </Section>
      <Section tone="white" eyebrow="Why switch" title="Compared with spreadsheets and generic tools">
        <CompareTable caption="Comparison of approaches" cols={["Capability", "Spreadsheets", "Generic CRM", "Configured for property management"]} rows={[
          ["Owner-specific pipeline", false, "You build it", true],
          ["Automatic follow-up", false, "Varies", true],
          ["Missed call text back", false, "Add-on", true],
          ["Source attribution", false, "Varies", true],
          ["Guided implementation", false, "Varies", true],
        ]} />
      </Section>
      <FaqBlock tone="paper" items={[
        { q: "Is the CRM built on GoHighLevel?", a: "We offer GoHighLevel setup and customization. The platform recommended for you is confirmed during discovery." },
        { q: "Can we import our contacts?", a: "Yes, contact data can usually be imported after review and cleanup, with appropriate permissions." },
        { q: "Does it replace property management accounting software?", a: "No. The CRM focuses on growth, communication and sales; accounting and leasing remain in your property software." },
        { q: "Is the dashboard on this page live?", a: "No. It is an interactive front-end preview with illustrative data." },
      ]} />
      <Related tone="white" title="Services around your CRM" items={["gohighlevel", "n8n-automation", "lead-generation"].map(service)} />
      <FinalCta title="See your pipeline in the CRM." text="We’ll walk through your lead-to-client process in a live demo." />
    </>
  );
}
