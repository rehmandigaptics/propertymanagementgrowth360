import Image from "next/image";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/blocks";
import { FaqExplorer } from "@/components/widgets/main";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Frequently Asked Questions", "Answers about the property management CRM, integrations, GoHighLevel, n8n automation, lead generation and getting started.", "/faqs", "/propertymanagementgrowth360/images/owner-phone-reviewing-paperwork.webp");

const GROUPS = [
  { name: "General", items: [
    { q: "What is PropertyManagementGrowth360?", a: "A provider of CRM, lead generation, marketing and automation solutions exclusively for property management companies." },
    { q: "How do we get started?", a: "Contact us. We’ll learn about your portfolio and goals, then outline a recommended implementation plan." },
    { q: "Who is it for?", a: "Residential, commercial, multifamily, HOA, vacation rental and investor-focused management companies." },
  ] },
  { name: "CRM", items: [
    { q: "Is your CRM specifically designed for property management companies?", a: "Yes. Pipelines, fields and automations are configured around how property managers win and serve owners." },
    { q: "Can we customize CRM workflows?", a: "Yes. Pipelines, forms, templates, triggers and hand-off rules are tailored to your team." },
    { q: "Can you import our existing contacts?", a: "Usually, after reviewing data quality and permissions." },
  ] },
  { name: "Integrations", items: [
    { q: "Can you integrate with our existing property management software?", a: "Often, depending on whether it offers an API, webhooks or exports. We confirm feasibility during discovery." },
    { q: "Do you provide GoHighLevel setup and customization?", a: "Yes, including pipelines, funnels, calendars, workflows and integrations." },
    { q: "How can n8n automate our business processes?", a: "By connecting apps and moving data between them: lead routing, onboarding tasks, notifications and reporting." },
  ] },
  { name: "Marketing", items: [
    { q: "Do you help generate property owner leads?", a: "Yes, through paid search and social, SEO, landing pages and follow-up. No specific result is guaranteed." },
    { q: "Is advertising spend included?", a: "Ad platform spend is a separate cost, agreed with you in advance." },
    { q: "Do you manage reviews?", a: "We help request, monitor and respond to reviews in line with platform rules." },
  ] },
  { name: "Pricing", items: [
    { q: "How much does it cost?", a: "Pricing is quoted based on your scope. We do not publish fixed figures." },
    { q: "Are there third-party fees?", a: "Software, phone, messaging and advertising costs may apply and are explained before you commit." },
  ] },
];

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: GROUPS.flatMap((g) => g.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero crumbs={[{ label: "FAQs" }]} eyebrow="Help centre" title="Questions, answered plainly." lead="Search or filter by topic. If something is missing, ask us." secondary={{ label: "Explore the CRM", href: "/crm-platform" }} visual={<div className="relative aspect-[16/8] overflow-hidden rounded-lg"><Image src="/propertymanagementgrowth360/images/owner-phone-reviewing-paperwork.webp" alt="Property owner on a phone call while reviewing rental paperwork" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>} />
      <Section><FaqExplorer groups={GROUPS} /></Section>
      <FinalCta title="Still have a question?" text="Send it to us and we’ll answer it against your situation." />
    </>
  );
}
