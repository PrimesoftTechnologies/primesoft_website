// src/app/solutions/page.tsx
import type { Metadata } from "next";
import SolutionsHero from "@/components/solutions/solutions-hero";
import LogisticsShowcaseSection from "@/components/solutions/logistics-showcase-section";
import OdooPlatformSection from "@/components/solutions/odoo-platform-section";
import IndustrySolutionsSection from "@/components/solutions/industry-solutions-section";
import FeaturedClientsSection from "@/components/solutions/featured-clients-section";
import ClientLogoWall from "@/components/solutions/client-logo-wall";
import OdooCredentialsSection from "@/components/solutions/odoo-credentials-section";
import SolutionsCtaSection from "@/components/solutions/solutions-cta-section";
import WhatsAppPopup from "@/components/whatsapp-popup";

const description =
  "Odoo ERP solutions from PrimeSoft Technologies, an official Odoo Silver Partner in Tanzania. Explore our industry expertise, client portfolio and Odoo 19 certified consultants.";

export const metadata: Metadata = {
  title: "Odoo ERP Solutions & Client Portfolio | PrimeSoft Technologies",
  description,
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "Odoo ERP Solutions | PrimeSoft Technologies",
    description,
    url: "https://primesoft.co.tz/solutions",
    siteName: "PrimeSoft Technologies",
    type: "website",
    images: [
      {
        url: "https://primesoft.co.tz/images/solutions/photos/primesoft-team.webp",
        width: 1204,
        height: 804,
        alt: "The PrimeSoft Technologies team",
      },
    ],
  },
};

export default function SolutionsPage() {
  return (
    <main>
      <SolutionsHero />
      <LogisticsShowcaseSection />
      <OdooPlatformSection />
      <IndustrySolutionsSection />
      <FeaturedClientsSection />
      <ClientLogoWall />
      <OdooCredentialsSection />
      <SolutionsCtaSection />
      <WhatsAppPopup />
    </main>
  );
}
