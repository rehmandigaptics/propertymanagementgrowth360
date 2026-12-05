import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { ArrowUpRight, CircleHelp, Layers } from "lucide-react";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/blocks";
import { pageMeta } from "@/lib/seo";

const FORM_ID = "gAdLlbgnVGvkAmsFoEu6";

export const metadata = pageMeta("Contact Us", "Contact PropertyManagementGrowth360 about CRM, lead generation and automation for your property management company.", "/contact", "/propertymanagementgrowth360/images/client-support-advisor-headset.webp");

const PATHS = [
  { href: "/faqs", t: "Read the FAQs", d: "Quick answers on setup and integrations.", Icon: CircleHelp },
  { href: "/services", t: "Browse services", d: "Find the right starting point.", Icon: Layers },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact Us" }]} eyebrow="Contact" title="Tell us about your portfolio." lead="Whether you’re comparing CRMs or fixing a leaky follow-up process, start the conversation here." actions={false} image={{ src: "/propertymanagementgrowth360/images/client-support-advisor-headset.webp", alt: "Client support advisor wearing a headset at a desk" }} />
      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div data-reveal="left" className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_36px_70px_-44px_rgba(11,22,40,0.4)] sm:p-9">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300" aria-hidden />
            <h2 className="text-2xl font-bold sm:text-3xl">Send a message</h2>
            <p className="mb-5 mt-2 text-sm text-slate-500">Share a few details about your company and what you need.</p>
            {/* Hosted form. The embed script below resizes the iframe to fit it. */}
            <iframe
              src={`https://links.360growthlab.com/widget/form/${FORM_ID}`}
              id={`inline-${FORM_ID}`}
              title="Send message Form rehman Ali"
              className="block h-[586px] w-full rounded-[10px] border-0"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Send message Form rehman Ali"
              data-height="586"
              data-layout-iframe-id={`inline-${FORM_ID}`}
              data-form-id={FORM_ID}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
            />
            <Script src="https://links.360growthlab.com/js/form_embed.js" strategy="afterInteractive" />
          </div>
          <div data-reveal="right">
            <ul className="space-y-3">
              {PATHS.map(({ href, t, d, Icon }) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_-28px_rgba(11,22,40,0.4)] sm:p-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-500/20 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-navy-950">
                      <Icon className="size-[22px]" strokeWidth={1.7} aria-hidden />
                    </span>
                    <span className="mr-auto"><span className="block font-display font-bold">{t}</span><span className="block text-sm text-slate-500">{d}</span></span>
                    <ArrowUpRight className="size-5 shrink-0 text-slate-400 transition-[rotate,color] duration-300 group-hover:rotate-45 group-hover:text-emerald-600" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_30px_56px_-34px_rgba(11,22,40,0.5)]">
              <Image src="/propertymanagementgrowth360/images/advisor-meeting-property-owners.webp" alt="Property management advisor meeting two property owners at their kitchen table" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
