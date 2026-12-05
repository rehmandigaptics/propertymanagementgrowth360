import { PageHero } from "@/components/page/PageHero";
import { CompareTable, FaqBlock, ImageBand, PointGrid, Related, Section, Steps } from "@/components/page/blocks";
import { DealTracker } from "@/components/widgets/industries";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry, service } from "@/lib/site";

export const metadata = pageMeta("Commercial Property Management CRM", "Track long sales cycles, multiple decision-makers and proposals for office, retail and industrial property management.", "/solutions/commercial", "/propertymanagementgrowth360/images/commercial-office-building-plaza.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="flip" crumbs={[{ label: "Solutions", href: "/solutions" }, { label: "Commercial" }]} eyebrow="Commercial property management" title="Manage long deals with many decision makers." lead="Office, retail and industrial mandates take months and involve committees. Keep every stakeholder, document and next step visible." visual={<DealTracker />} secondary={{ label: "CRM pipelines", href: "/crm-platform#explore" }} />
      <Section eyebrow="Built for the cycle" title="What commercial teams need to see">
        <PointGrid cols={4} items={[
          { t: "Stakeholder mapping", d: "Record owners, asset managers, finance and brokers on one opportunity." },
          { t: "Document tracking", d: "Know which proposal version went where and when to follow up." },
          { t: "Contract timing", d: "Set reminders ahead of incumbent contract expirations." },
          { t: "Relationship history", d: "Preserve context when team members change." },
        ]} />
      </Section>
      <ImageBand src="/propertymanagementgrowth360/images/commercial-property-manager-lobby-tour.webp" alt="Commercial property manager showing two clients around an office lobby" title="Arrive at the board meeting prepared." text="Meeting notes, open questions and promised follow-ups live on the opportunity record, so nothing depends on memory." />
      <Section tone="white" eyebrow="Sales process" title="A pipeline that matches how mandates are awarded">
        <Steps items={[
          { t: "Prospect", d: "Identify target assets and relationships worth nurturing." },
          { t: "Tour & discovery", d: "Capture building condition, goals and current service gaps." },
          { t: "Proposal", d: "Track versions, questions and the decision timeline." },
          { t: "Transition", d: "Run a structured takeover checklist after award." },
        ]} />
      </Section>
      <Section eyebrow="Difference" title="Commercial and residential selling are not the same">
        <CompareTable caption="Residential versus commercial sales process" cols={["Aspect", "Residential owner", "Commercial owner"]} rows={[
          ["Decision makers", "One or two", "Several roles"],
          ["Typical cadence", "Days to weeks", "Weeks to months"],
          ["Primary follow-up", "Text and phone", "Email and meetings"],
          ["Key trigger", "Vacancy or frustration", "Contract term or acquisition"],
        ]} />
      </Section>
      <FaqBlock items={[
        { q: "Can one opportunity have several contacts?", a: "Yes. Multiple stakeholders can be associated with an opportunity and tagged by role." },
        { q: "Can we track contract renewal dates?", a: "Yes, with custom date fields and reminder workflows." },
        { q: "Does it handle lease administration?", a: "No. This focuses on business development and client communication, not lease accounting or administration." },
      ]} />
      <Related title="Services for commercial managers" items={["digital-marketing", "reporting-analytics", "n8n-automation"].map(service)} />
      <Related tone="white" title="Other property types" items={["multifamily", "hoa-community", "real-estate-investors"].map(industry)} />
      <FinalCta title="Win your next commercial mandate." text="Walk through a stakeholder-aware pipeline in a demo." />
    </>
  );
}
