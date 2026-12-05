import Image from "next/image";
import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, PointGrid, Related, Section, Showcase, Steps } from "@/components/page/blocks";
import { ReportDashboard } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("Reporting & Growth Analytics", "Track lead sources, campaign performance, sales pipelines and conversion opportunities for your property management company.", "/services/reporting-analytics", "/propertymanagementgrowth360/images/business-analytics-monitor.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="editorial" crumbs={[{ label: "Services", href: "/services" }, { label: "Reporting & Analytics" }]} eyebrow="Reporting & analytics" title="One honest view of growth." lead="See where owner leads come from, how they move and where they stall — without stitching spreadsheets together." visual={<div className="relative aspect-[21/8] overflow-hidden rounded-lg"><Image src="/propertymanagementgrowth360/images/business-analytics-monitor.webp" alt="Wide monitor displaying business analytics charts in a modern office" fill priority sizes="100vw" className="object-cover" /></div>} secondary={{ label: "CRM reporting", href: "/crm-platform#features" }} />
      <Showcase eyebrow="Dashboard" title="Switch the range, keep the context" intro="Every figure ties back to contacts in your pipeline, so you can drill from a number to the people behind it." bullets={["Leads, bookings and pipeline value side by side", "Source comparison across channels", "Stage-by-stage conversion", "Scheduled summaries for leadership"]}>
        <ReportDashboard />
      </Showcase>
      <Section tone="white" eyebrow="Definitions" title="Metrics we agree on first">
        <PointGrid cols={4} items={[
          { t: "Owner lead", d: "An inquiry from someone who could hire you to manage property." },
          { t: "Qualified", d: "Fits your property type, area and minimum criteria." },
          { t: "Conversion rate", d: "Share of leads that move from one defined stage to the next." },
          { t: "Pipeline value", d: "Estimated annual management revenue of open opportunities." },
          { t: "Speed to lead", d: "Time between inquiry and first meaningful response." },
          { t: "Source", d: "The channel and campaign that produced the contact." },
          { t: "Cost per signed owner", d: "Marketing spend divided by new clients from it." },
          { t: "Doors added", d: "Units brought under management in a period." },
        ]} />
      </Section>
      <Section tone="navy" grid eyebrow="Practice" title="Turning reports into decisions">
        <Steps dark items={[
          { t: "Instrument", d: "Make sure forms, calls and campaigns are tagged consistently." },
          { t: "Baseline", d: "Record your starting point before judging changes." },
          { t: "Review", d: "Meet on a regular cadence around a short list of questions." },
          { t: "Act", d: "Choose one or two improvements and measure them." },
        ]} />
      </Section>
      <FaqBlock tone="paper" items={[
        { q: "Can you include data from our other software?", a: "Where an API or export exists, it can often be brought in. We confirm feasibility first." },
        { q: "Is historical data imported?", a: "Importing is possible if the data is available and reasonably clean." },
        { q: "Are the numbers on this page real results?", a: "No. All dashboard figures are illustrative sample data." },
      ]} />
      <Related tone="white" title="Related services" items={["digital-marketing", "n8n-automation", "lead-generation"].map(service)} />
      <FinalCta title="Know what’s working." text="Tell us the questions you can’t answer today." />
    </>
  );
}
