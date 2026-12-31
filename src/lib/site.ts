// src/lib/site.ts
// Site-wide constants used for metadata, structured data and contact CTAs.

export const siteUrl = "https://primesoft.co.tz";
export const siteName = "PrimeSoft Technologies";

export const contact = {
  phoneDisplay: "+255 746 805 383",
  phoneHref: "tel:+255746805383",
  email: "info@primesoft.co.tz",
  whatsappNumber: "255746805383",
} as const;

export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

export const whatsappHref = (message: string) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mailtoHref = (subject: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

/** Contact page link that preselects a service in the enquiry form. */
export const contactHref = (service?: string) =>
  service ? `/contact?service=${encodeURIComponent(service)}#contact-form` : "/contact";

export const organizationJsonLd = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/images/primesoft-logo-transparent.png`,
  email: contact.email,
  telephone: contact.phoneDisplay.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dar es Salaam",
    addressCountry: "TZ",
  },
} as const;
