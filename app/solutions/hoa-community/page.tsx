import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, ImageBand, Related, Section, Showcase, SplitList, Steps } from "@/components/page/blocks";
import { BoardCalendar } from "@/components/widgets/industries";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { industry, service } from "@/lib/site";

export const metadata = pageMeta("HOA & Community Management CRM", "Manage board relationships, bids and renewals with clear follow-up cadences for HOA and community management companies.", "/solutions/hoa-community", "/propertymanagementgrowth360/images/hoa-board-meeting.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="center" crumbs={[{ label: "Solutions", href: "/solutions" }, { label: "HOA & Community" }]} eyebrow="HOA & community management" title="Stay with the board through the whole cycle." lead="Boards deliberate on their own calendar and members rotate. Keep your relationships, bids and renewals organized all year." visual={<div className="mx-auto max-w-3xl text-left"><BoardCalendar /></div>} secondary={{ label: "Email & SMS marketing", href: "/services/email-sms-marketing" }} />
      <SplitList eyebrow="Challenges" title="Committee selling is different" intro="Winning an association means serving a group, and keeping one means serving it consistently." items={[
        { t: "Rotating board members", d: "A champion can leave after an election. Multiple relationships reduce that risk." },
        { t: "Request-for-proposal timing", d: "Bids cluster around budget and contract dates that are easy to miss." },
        { t: "Slow decisions", d: "Patient, useful follow-up wins over occasional check-ins." },
        { t: "Renewal surprises", d: "Early visibility gives time to address concerns before a vote." },
      ]} />
      <ImageBand src="/propertymanagementgrowth360/images/hoa-board-meeting.webp" alt="Community manager presenting to a homeowners association board" title="Communities remember responsiveness." text="Record every request and reply so your team can show boards exactly what was done." />
      <Section eyebrow="Engagement plan" title="From first bid to renewal">
        <Steps items={[
          { t: "Research", d: "Note association size, amenities, contract timing and decision process." },
          { t: "Present", d: "Coordinate meetings, materials and follow-up questions." },
          { t: "Onboard", d: "Collect governing documents and introduce your team." },
          { t: "Renew", d: "Review performance and concerns well ahead of term end." },
        ]} />
      </Section>
      <Showcase tone="white" flip eyebrow="Communication" title="One history for each association" intro="Board members, vendors and your managers share context instead of forwarding long email chains." bullets={["Contacts grouped by association and role", "Meeting follow-ups assigned as tasks", "Renewal reminders at 90, 60 and 30 days", "Feedback requests after key milestones"]}>
        <div className="rounded-xl border border-slate-200 bg-paper p-5">
          {[["Board president", "Asked about reserve study timeline", "Reply due today"], ["Treasurer", "Opened budget summary", "No action"], ["Community manager", "Logged pool vendor visit", "Shared with board"]].map(([w, a, s]) => (
            <div key={w} className="mb-3 rounded-lg border border-slate-200 bg-white p-4 last:mb-0">
              <p className="text-sm font-bold">{w}</p><p className="text-sm text-slate-600">{a}</p><p className="mt-1 font-mono text-[11px] text-emerald-700">{s}</p>
            </div>
          ))}
          <p className="mt-3 font-mono text-[10px] text-slate-400">Illustrative timeline</p>
        </div>
      </Showcase>
      <FaqBlock tone="paper" items={[
        { q: "Is this an HOA accounting or portal system?", a: "No. It focuses on acquiring and keeping association clients and organizing communication." },
        { q: "Can we manage many contacts per association?", a: "Yes, contacts can be grouped and tagged by role." },
        { q: "Can reminders follow our contract dates?", a: "Yes, date-based workflows can trigger tasks and messages." },
      ]} />
      <Related tone="white" title="Services for community managers" items={["email-sms-marketing", "reputation-management", "seo"].map(service)} />
      <Related title="Other property types" items={["residential", "multifamily", "commercial"].map(industry)} />
      <FinalCta title="Never miss a board’s decision window." text="See how bids and renewals can be tracked in one calendar." />
    </>
  );
}
