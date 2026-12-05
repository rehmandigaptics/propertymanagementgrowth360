import { PageHero } from "@/components/page/PageHero";
import { FaqBlock, FeatureRows, PointGrid, Related, Section, SplitList } from "@/components/page/blocks";
import { SearchPreview } from "@/components/widgets/services";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";
import { service } from "@/lib/site";

export const metadata = pageMeta("SEO for Property Management Companies", "Local SEO, technical SEO and content that help property management companies get found by rental owners and boards.", "/services/seo", "/propertymanagementgrowth360/images/local-search-map-laptop.webp");

export default function Page() {
  return (
    <>
      <PageHero variant="flip" crumbs={[{ label: "Services", href: "/services" }, { label: "SEO" }]} eyebrow="Search engine optimization" title="Be the manager owners find nearby." lead="Local and organic SEO built around the areas and property types you serve, so owners discover you while comparing options." visual={<SearchPreview />} secondary={{ label: "Paid marketing", href: "/services/digital-marketing" }} />
      <SplitList eyebrow="Foundations" title="Four layers of local visibility" intro="SEO compounds when the basics are right. We work through them in order." image={{ src: "/propertymanagementgrowth360/images/local-search-map-laptop.webp", alt: "Marketer reviewing local map search results on a laptop" }} items={[
        { t: "Business profile", d: "Accurate categories, service areas, hours, photos and consistent contact information." },
        { t: "Technical health", d: "Crawlable pages, fast loading, mobile usability and structured data." },
        { t: "Local content", d: "Useful pages about the neighbourhoods, property types and questions owners actually have." },
        { t: "Authority", d: "Legitimate local citations and mentions — no purchased link schemes." },
      ]} />
      <Section tone="navy" grid eyebrow="Search intent" title="The searches worth earning">
        <PointGrid dark cols={4} items={[
          { t: "Hiring intent", d: "“Property manager near me” and service-plus-city searches." },
          { t: "Switching intent", d: "Owners unhappy with a current manager and comparing alternatives." },
          { t: "Learning intent", d: "Questions about fees, leasing, compliance and self-managing." },
          { t: "Specialist intent", d: "HOA, vacation rental, multifamily and commercial management searches." },
        ]} />
      </Section>
      <FeatureRows rows={[{ t: "Reporting you can read", d: "We show visibility, traffic and inquiries together, so SEO is judged by business outcomes.", bullets: ["Search queries and landing pages", "Calls and form submissions from organic search", "Work completed and what comes next"], image: { src: "/propertymanagementgrowth360/images/colleagues-reviewing-performance-report.webp", alt: "Two colleagues reviewing performance charts at a standing table" }, link: { href: "/services/reporting-analytics", label: "Reporting & analytics" } }]} />
      <FaqBlock items={[
        { q: "Can you guarantee a first-page ranking?", a: "No. Search engines control rankings and nobody can guarantee a position." },
        { q: "How long does SEO take?", a: "It is typically a months-long effort whose pace depends on competition, your site and your market." },
        { q: "Do you write the content?", a: "We can draft it, with your team reviewing for accuracy and local knowledge before publishing." },
      ]} />
      <Related title="Related services" items={["website-funnel-development", "reputation-management", "digital-marketing"].map(service)} />
      <FinalCta title="Show up where owners are looking." text="We’ll discuss your current local visibility and priorities." />
    </>
  );
}
