import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/page/Accordion";

const FAQS = [
  { q: "What is PropertyManagementGrowth360?", a: "PropertyManagementGrowth360 provides CRM, lead generation, marketing and automation solutions built exclusively for property management companies, so you can attract more property owners and run a more efficient business." },
  { q: "Is your CRM specifically designed for property management companies?", a: "Yes. Our CRM setups are built around the way property managers win owners: owner lead pipelines, missed-call text back, automated follow-ups, tour and call scheduling, reputation requests and attribution reporting." },
  { q: "Can you integrate with our existing property management software?", a: "In many cases, yes. We evaluate your current tools and connect them where an API, webhook or automation platform such as n8n makes it possible. We’ll confirm what’s feasible for your stack during discovery." },
  { q: "Do you provide GoHighLevel setup and customization?", a: "Yes. We handle GoHighLevel account setup, custom fields, pipelines, funnels, calendars, workflows and integrations, configured specifically for property management." },
  { q: "How can n8n automate our business processes?", a: "n8n connects your apps and moves data between them. Typical examples include routing new leads into your CRM, triggering follow-ups, syncing appointments, notifying your team and generating reports — without manual copy-and-paste." },
  { q: "Do you help generate property owner leads?", a: "Yes. We build and manage acquisition campaigns across channels such as Google Ads, Meta Ads, local SEO and landing pages, with every lead flowing into your CRM and tracked to its source." },
  { q: "Can we customize CRM workflows?", a: "Absolutely. Pipelines, forms, message templates, triggers and handoff rules are all tailored to your services, team structure and approval process." },
  { q: "How do we get started?", a: "Contact us. We’ll learn about your portfolio and goals, show how the CRM and automations would work for you, and outline a recommended implementation plan." },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-slate-200 bg-white py-20 lg:py-28">
      <Reveal>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <div data-reveal="left" className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently Asked Questions">
              Can’t find your answer? Contact us and we’ll walk through your specific situation.
            </SectionHeading>
          </div>
          <div data-reveal="right">
            <Accordion items={FAQS} />
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
