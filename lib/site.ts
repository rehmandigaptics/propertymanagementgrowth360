import {
  BarChart3,
  Building,
  Building2,
  Globe,
  Home,
  Landmark,
  Mail,
  Megaphone,
  Mic,
  Palmtree,
  Search,
  Star,
  TrendingUp,
  Users,
  UserSearch,
  Waypoints,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const SITE_NAME = "PropertyManagementGrowth360";
export const SITE_URL = "https://rehmandigaptics.github.io/propertymanagementgrowth360";

export type NavItem = { slug: string; href: string; title: string; short: string; img: string; Icon: LucideIcon };

const svc = (slug: string, title: string, short: string, img: string, Icon: LucideIcon): NavItem => ({
  slug, title, short, img, Icon, href: `/services/${slug}`,
});
const ind = (slug: string, title: string, short: string, img: string, Icon: LucideIcon): NavItem => ({
  slug, title, short, img, Icon, href: `/solutions/${slug}`,
});

export const SERVICES: NavItem[] = [
  svc("lead-generation", "Lead Generation", "Attract owners, landlords and investors", "advisor-meeting-property-owners", UserSearch),
  svc("n8n-automation", "n8n Automation", "Connect apps and remove busywork", "automation-workflow-laptop", Waypoints),
  svc("gohighlevel", "GoHighLevel Services", "GHL setup, pipelines and workflows", "sales-pipeline-monitor", Zap),
  svc("ai-voice-agents", "AI Receptionist & Voice Agents", "Answer, qualify and book around the clock", "after-hours-reception-phone", Mic),
  svc("website-funnel-development", "Website & Funnel Development", "Pages built to capture owner leads", "property-website-laptop-phone-mockup", Globe),
  svc("digital-marketing", "Digital Marketing", "Google, Meta and targeted campaigns", "social-ad-smartphone", Megaphone),
  svc("seo", "SEO", "Get found for local management searches", "local-search-map-laptop", Search),
  svc("reputation-management", "Reputation Management", "Earn and respond to more reviews", "resident-greeting-property-manager", Star),
  svc("email-sms-marketing", "Email & SMS Marketing", "Nurture leads until they are ready", "property-owner-reading-message", Mail),
  svc("reporting-analytics", "Reporting & Analytics", "See what produces signed owners", "business-analytics-monitor", BarChart3),
];

export const INDUSTRIES: NavItem[] = [
  ind("residential", "Residential Property Management", "Single-family and small portfolios", "single-family-rental-home", Home),
  ind("commercial", "Commercial Property Management", "Office, retail and industrial", "commercial-office-building-plaza", Building2),
  ind("multifamily", "Multifamily Property Management", "Apartment communities", "multifamily-apartment-courtyard", Building),
  ind("hoa-community", "HOA & Community Management", "Boards, bids and renewals", "townhome-community-clubhouse", Users),
  ind("vacation-rental", "Vacation Rental Management", "Short-term rental owners", "coastal-vacation-rental-deck", Palmtree),
  ind("real-estate-investors", "Real Estate Investors", "Investor client acquisition", "real-estate-investor-rooftop", TrendingUp),
];

export const COMPANY = [
  { href: "/about", title: "About Us" },
  { href: "/pricing", title: "Pricing" },
  { href: "/faqs", title: "FAQs" },
  { href: "/contact", title: "Contact Us" },
];

export const LEGAL = [
  { href: "/privacy-policy", title: "Privacy Policy" },
  { href: "/terms", title: "Terms & Conditions" },
];

export const CRM_LINKS = [
  { href: "/crm-platform#explore", title: "Platform tour" },
  { href: "/crm-platform#features", title: "Features" },
  { href: "/crm-platform#integrations", title: "Integrations" },
  { href: "/pricing", title: "Plans & pricing" },
];

export const CRM_ICON = Landmark;

export const ALL_PATHS = [
  "/",
  "/crm-platform",
  "/services",
  "/solutions",
  ...SERVICES.map((s) => s.href),
  ...INDUSTRIES.map((s) => s.href),
  ...COMPANY.map((s) => s.href),
  ...LEGAL.map((s) => s.href),
];

export const service = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
export const industry = (slug: string) => INDUSTRIES.find((s) => s.slug === slug)!;
