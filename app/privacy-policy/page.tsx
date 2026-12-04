import { LegalPage } from "@/components/page/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy Policy", "How PropertyManagementGrowth360 intends to handle personal information.", "/privacy-policy");

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" intro="How we intend to handle information in connection with this website and our services." sections={[
      { h: "Scope", p: ["This policy applies to this website and inquiries about PropertyManagementGrowth360 services."] },
      { h: "Contact form", p: ["The form on our Contact page is an embedded form hosted at links.360growthlab.com. Information you submit through it is sent to that service so that we can respond to you. The embedded form may use cookies or similar technologies."] },
      { h: "Information we may collect", p: ["Through our forms and services, we may collect:"],list: ["Contact details such as name, email, phone and company", "Information you share about your business and needs", "Basic technical data such as device, browser and pages visited"] },
      { h: "How information is used", p: ["Information would be used to respond to inquiries, provide services, improve the website and meet legal obligations."] },
      { h: "Sharing", p: ["We may use service providers that process data on our behalf. We would list or describe them here before enabling them. We do not intend to sell personal information."] },
      { h: "Cookies and analytics", p: ["Any analytics or advertising cookies added later must be disclosed here, with consent controls where the law requires them."] },
      { h: "Retention and security", p: ["Information should be kept only as long as needed and protected with reasonable safeguards. No system is completely secure."] },
      { h: "Your choices", p: ["Depending on where you live, you may have rights to access, correct or delete personal information, or to opt out of certain processing."] },
      { h: "Contact and changes", p: ["Send privacy requests through our Contact page. A dedicated privacy contact and the effective date must be added before launch."] },
    ]} />
  );
}
