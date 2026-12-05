import { Banknote, ClipboardList, FileSignature, MailCheck, RefreshCw, Wrench } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, PointGrid, Related, Section, SplitList } from "@/components/page/blocks";
import { RecipeCanvas } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("n8n Automation Services", "Custom n8n workflows for property management companies: connect your CRM, forms, calendars and software and remove repetitive tasks.", "/services/n8n-automation", "/propertymanagementgrowth360/images/automation-workflow-laptop.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="center" crumbs={[{ label: "Services", href: "/services" }, { label: "n8n Automation" }]} eyebrow="n8n automation services" title="Connect your tools. Retire the copy-and-paste." lead="We design, build and document n8n workflows that move information between your CRM, forms, inboxes and property software." visual={<div className="mx-auto max-w-3xl text-left"><RecipeCanvas /></div>} secondary={{ label: "GoHighLevel services", href: "/services/gohighlevel" }} />
      <Section eyebrow="Use cases" title="Where property teams lose hours">
        <PointGrid items={[
          { Icon: ClipboardList, t: "Lead routing", d: "Send each inquiry to the right person by area, property type or portfolio size." },
          { Icon: FileSignature, t: "Owner onboarding", d: "Trigger agreements, document requests and kickoff tasks once a deal is won." },
          { Icon: Wrench, t: "Maintenance intake", d: "Turn emails and form submissions into structured tickets and vendor alerts." },
          { Icon: Banknote, t: "Billing hand-offs", d: "Pass signed-client details to payment or accounting tools where an API allows." },
          { Icon: MailCheck, t: "Owner updates", d: "Assemble and send recurring summaries on a schedule." },
          { Icon: RefreshCw, t: "Data sync", d: "Keep contacts consistent across systems instead of editing them twice." },
        ]} />
      </Section>
      <SplitList tone="navy" eyebrow="Delivery" title="Automation you can understand later" intro="A workflow is only useful if your team trusts it. We build for visibility and failure handling, not just the happy path." items={[
        { t: "Process mapping", d: "We document the current manual steps, owners and exceptions before building." },
        { t: "Feasibility check", d: "We confirm which of your tools expose APIs, webhooks or exports." },
        { t: "Build and test", d: "Workflows are tested with sample records, including bad and missing data." },
        { t: "Alerts and logging", d: "Failures notify a named person rather than silently dropping work." },
        { t: "Handover", d: "You receive plain-language documentation of what runs and when." },
      ]} />
      <Section tone="white" eyebrow="Before and after" title="Manual work compared with an automated workflow">
        <CompareTable caption="Manual process versus automated workflow" cols={["Task", "Manual", "With n8n"]} rows={[
          ["New inquiry entry", "Typed in by hand", "Created automatically"],
          ["First response", "When someone is free", "Triggered on arrival"],
          ["Onboarding checklist", "Remembered per client", "Generated from a template"],
          ["Owner reporting", "Assembled each month", "Scheduled and assembled"],
          ["Error visibility", "Found by the client", "Alert to your team"],
        ]} />
      </Section>
      <FaqBlock tone="paper" items={[
        { q: "Can n8n connect to our property management software?", a: "It depends on whether your software offers an API, webhooks or reliable exports. We check this during discovery before promising anything." },
        { q: "Where is n8n hosted?", a: "n8n can run as a cloud service or self-hosted. We recommend an option based on your data and maintenance needs." },
        { q: "What happens if a workflow breaks?", a: "Workflows include error handling and notifications. Ongoing monitoring can be part of a support arrangement." },
      ]} />
      <Related tone="white" title="Pairs well with" items={["gohighlevel", "reporting-analytics", "ai-voice-agents"].map(service)} />
      <FinalCta title="Which task should never be manual again?" text="Bring us your most repetitive process and we’ll show how it could run." />
    </>
  );
}
