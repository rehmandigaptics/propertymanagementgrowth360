import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteDescription =
  "An all-in-one CRM, lead generation, and automation solution built to help property management companies attract more property owners, streamline operations, and scale.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rehmandigaptics.github.io/propertymanagementgrowth360"),
  title: {
    default: "PropertyManagementGrowth360 — CRM, Lead Generation & Automation for Property Managers",
    template: "%s | PropertyManagementGrowth360",
  },
  description: siteDescription,
  applicationName: "PropertyManagementGrowth360",
  keywords: [
    "property management CRM",
    "property owner lead generation",
    "GoHighLevel for property managers",
    "n8n automation",
    "property management marketing",
  ],
  openGraph: {
    title: "PropertyManagementGrowth360 — Manage More Properties. Close More Deals.",
    description: siteDescription,
    type: "website",
    images: [{ url: "/propertymanagementgrowth360/images/luxury-apartment-building-dusk.webp", width: 1400, height: 933 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B1628",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "PropertyManagementGrowth360",
  description: siteDescription,
  serviceType: [
    "Property management CRM",
    "Lead generation",
    "n8n automation",
    "GoHighLevel services",
  ],
  audience: { "@type": "Audience", audienceType: "Property management companies" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      {/* Extensions such as Grammarly add attributes to <body> before React loads. */}
      <body className="min-h-screen bg-paper text-ink" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
          <Header />
          <main id="main" className="overflow-x-clip">{children}</main>
          <Footer />
      </body>
    </html>
  );
}
