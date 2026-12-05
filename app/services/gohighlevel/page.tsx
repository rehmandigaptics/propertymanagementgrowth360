import { CalendarDays, Filter, FormInput, Inbox, LayoutTemplate, Workflow } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, ImageBand, PointGrid, Related, Section, Steps } from "@/components/page/blocks";
import { BuildChecklist } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("GoHighLevel (GHL) Services", "GoHighLevel setup, customization, pipelines, funnels, workflows and integrations configured for property management companies.", "/services/gohighlevel", "/propertymanagementgrowth360/images/sales-pipeline-monitor.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="flip" crumbs={[{ label: "Services", href: "/services" }, { label: "GoHighLevel Services" }]} eyebrow="GoHighLevel setup & customization" title="GoHighLevel, configured for property management." lead="Skip the blank account. We set up pipelines, calendars, funnels and workflows around the way you win and onboard owners." visual={<BuildChecklist />} secondary={{ label: "Explore the CRM", href: "/crm-platform" }} />
      <Section eyebrow="Scope" title="What we build inside GHL">
        <PointGrid items={[
          { Icon: Filter, t: "Pipelines & opportunities", d: "Stages that reflect owner acquisition, proposals and onboarding." },
          { Icon: FormInput, t: "Custom fields & forms", d: "Capture units, property type, location and current management situation." },
          { Icon: LayoutTemplate, t: "Funnels & pages", d: "Rental-analysis and consultation funnels connected to the pipeline." },
          { Icon: CalendarDays, t: "Calendars", d: "Booking links, round-robin assignment and reminders." },
          { Icon: Workflow, t: "Workflows", d: "Follow-ups, missed call text back, review requests and task creation." },
          { Icon: Inbox, t: "Conversations & users", d: "Shared inbox, roles and permissions for your team." },
        ]} />
      </Section>
      <Section tone="white" eyebrow="Implementation" title="From empty account to daily tool">
        <Steps items={[
          { t: "Audit", d: "Review your current account, data and process — or start fresh." },
          { t: "Configure", d: "Build pipelines, fields, calendars, funnels and automations." },
          { t: "Migrate & test", d: "Import contacts carefully and run every workflow with test records." },
          { t: "Train & refine", d: "Walk your team through daily use and adjust after real activity." },
        ]} />
      </Section>
      <ImageBand src="/propertymanagementgrowth360/images/team-planning-workshop.webp" alt="Team mapping a process with sticky notes during a workshop" title="Adoption matters more than features." text="We keep the setup lean enough that leasing and business development staff actually use it every day, then add complexity only when it earns its place." />
      <FaqBlock tone="paper" items={[
        { q: "Do we need our own GoHighLevel subscription?", a: "That depends on how your engagement is structured. We explain the options and any third-party platform costs before you commit." },
        { q: "Can you fix an existing account?", a: "Yes. We can audit and clean up pipelines, fields and workflows in an account you already use." },
        { q: "Is this an official GoHighLevel partnership?", a: "No partnership or endorsement is implied. We provide configuration services for the platform." },
      ]} />
      <Related tone="white" title="Extend your setup" items={["n8n-automation", "website-funnel-development", "email-sms-marketing"].map(service)} />
      <FinalCta title="Want a GHL account that fits your business?" text="See how an owner pipeline would look with your stages and messages." />
    </>
  );
}
