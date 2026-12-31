// src/app/solutions/transport-management-system/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import PostCard from "@/components/blog/post-card";
import { RightIcon } from "@/components/icons";
import SolutionsCtaSection, { ChatIcon, MailIcon, MonitorIcon, PhoneIcon } from "@/components/solutions/solutions-cta-section";
import TmsAudiences from "@/components/transport/tms-audiences";
import TmsCapabilities from "@/components/transport/tms-capabilities";
import TmsFaq from "@/components/transport/tms-faq";
import TmsHero from "@/components/transport/tms-hero";
import TmsImplementation from "@/components/transport/tms-implementation";
import TmsJourney from "@/components/transport/tms-journey";
import TmsPlatform from "@/components/transport/tms-platform";
import WhatsAppPopup from "@/components/whatsapp-popup";
import { blogPosts } from "@/constants/blog";
import { capabilities, TMS_PATH, TMS_SERVICE, tmsFaqs, tmsMeta } from "@/constants/transport-management";
import { absoluteUrl, contact, contactHref, mailtoHref, organizationJsonLd, siteName, whatsappHref } from "@/lib/site";

const ogImage = "/images/logistics/og-transport-management.jpg";

export const metadata: Metadata = {
  title: tmsMeta.title,
  description: tmsMeta.description,
  keywords: [
    "Odoo transport management system",
    "transport management system Tanzania",
    "logistics ERP Tanzania",
    "truck fuel management",
    "fleet management Odoo",
    "cross-border transport Tanzania",
    "trucking software Dar es Salaam",
  ],
  alternates: { canonical: TMS_PATH },
  openGraph: {
    type: "website",
    title: tmsMeta.title,
    description: tmsMeta.description,
    url: TMS_PATH,
    siteName,
    locale: "en_TZ",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Fuel tanker trucks on the highway near Mbeya, Tanzania" }],
  },
  twitter: {
    card: "summary_large_image",
    title: tmsMeta.title,
    description: tmsMeta.description,
    images: [ogImage],
  },
};

const logisticsGuides = blogPosts.filter((post) => post.category.slug === "logistics-transport");

export default function TransportManagementSystemPage() {
  const url = absoluteUrl(TMS_PATH);
  return (
    <main>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: "Odoo Transport Management System",
              serviceType: "Transport management system implementation on Odoo",
              description: tmsMeta.description,
              url,
              image: absoluteUrl(ogImage),
              provider: { "@id": organizationJsonLd["@id"] },
              areaServed: { "@type": "Country", name: "Tanzania" },
              audience: { "@type": "BusinessAudience", audienceType: "Transport and logistics companies" },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Transport management capabilities",
                itemListElement: capabilities.map((capability) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: capability.title, description: capability.summary },
                })),
              },
            },
            organizationJsonLd,
            {
              "@type": "FAQPage",
              mainEntity: tmsFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Solutions", item: absoluteUrl("/solutions") },
                { "@type": "ListItem", position: 3, name: "Transport Management System", item: url },
              ],
            },
          ],
        }}
      />

      <TmsHero />
      <TmsJourney />
      <TmsCapabilities />
      <TmsAudiences />
      <TmsPlatform />
      <TmsImplementation />

      <section id="guides" aria-labelledby="guides-title" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-wide text-secondary-600 uppercase">Guides for transporters</div>
              <h2 id="guides-title" className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                The Methods Behind the System
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-500">
                Each guide explains one part of the work step by step, and works with any system, including a
                well-kept spreadsheet.
              </p>
            </div>
            <Link href="/blog" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3">
              All insights
              <RightIcon className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {logisticsGuides.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <TmsFaq />

      <SolutionsCtaSection
        id="book-a-demo"
        title="See It With"
        highlight="One of Your Own Trips"
        description="Choose a trip you have already completed and bring its fuel receipts, border charges and invoice. We will show you how the same trip looks in Odoo."
        actions={[
          {
            title: "Book a free demo",
            description: "The first consultation is free. Bring a completed trip.",
            href: contactHref(TMS_SERVICE),
            external: false,
            icon: <MonitorIcon />,
          },
          {
            title: "Chat on WhatsApp",
            description: "Tell us about your fleet and routes.",
            href: whatsappHref("Hello PrimeSoft, I'd like to see the Odoo transport management system."),
            external: true,
            icon: <ChatIcon />,
          },
          {
            title: "Call our team",
            description: contact.phoneDisplay,
            href: contact.phoneHref,
            external: false,
            icon: <PhoneIcon />,
          },
          {
            title: "Write to us",
            description: contact.email,
            href: mailtoHref("Transport management system demo"),
            external: false,
            icon: <MailIcon />,
          },
        ]}
      />
      <WhatsAppPopup />
    </main>
  );
}
