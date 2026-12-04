import { Hero } from "@/components/sections/Hero";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Challenges } from "@/components/sections/Challenges";
import { CrmPlatform } from "@/components/sections/CrmPlatform";
import { Services } from "@/components/sections/Services";
import { Automation } from "@/components/sections/Automation";
import { Solutions } from "@/components/sections/Solutions";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyUs } from "@/components/sections/WhyUs";
import { Analytics } from "@/components/sections/Analytics";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
        <Hero />
        <Ecosystem />
        <Challenges />
        <CrmPlatform />
        <Services />
        <Automation />
        <Solutions />
        <div id="how"><HowItWorks /></div>
        <WhyUs />
        <Analytics />
        <Faq />
        <FinalCta />
    </>
  );
}
