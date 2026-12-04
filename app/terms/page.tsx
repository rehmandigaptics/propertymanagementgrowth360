import { LegalPage } from "@/components/page/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms & Conditions", "Terms for using the PropertyManagementGrowth360 website.", "/terms");

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions" path="/terms" intro="The basic terms for using this website. Services are governed by a separate written agreement." sections={[
      { h: "Acceptance", p: ["By using this website you agree to these terms. If you do not agree, please do not use it."] },
      { h: "Website content", p: ["Content is provided for general information. Dashboards, workflows and figures shown are illustrative and are not performance claims or guarantees."] },
      { h: "Services and proposals", p: ["Scope, fees, term and responsibilities for any service are set out in a separate written proposal or agreement, which controls over website content."] },
      { h: "Acceptable use", p: ["You agree not to:"], list: ["Break the law or infringe others’ rights", "Attempt to disrupt or gain unauthorized access to the site", "Copy or republish content without permission"] },
      { h: "Third-party names and links", p: ["Third-party product names are trademarks of their owners. Mentioning them does not imply partnership or endorsement."] },
      { h: "Compliance responsibility", p: ["Clients remain responsible for compliance with laws that apply to their marketing, messaging, call recording, privacy and fair housing practices."] },
      { h: "Disclaimers and liability", p: ["The website is provided as is, without warranties to the extent permitted by law. Liability limits must be set by counsel."] },
      { h: "Changes and governing law", p: ["Terms may be updated. The governing law, legal entity name and effective date must be added before launch."] },
    ]} />
  );
}
