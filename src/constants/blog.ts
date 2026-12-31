// src/constants/blog.ts
// Registry of Insights articles. Article bodies live in src/content/blog/<slug>.tsx.

import { logisticsPhotos, type Photo } from "@/constants/logistics-photos";

export const blogCategories = {
  logistics: { slug: "logistics-transport", name: "Logistics & Transport" },
} as const;

export type BlogCategory = (typeof blogCategories)[keyof typeof blogCategories];

export type BlogPost = {
  slug: string;
  /** <title> from the content brief's front matter. */
  seoTitle: string;
  /** Visible H1. */
  title: string;
  description: string;
  /** One-line teaser for cards. */
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readingMinutes: number;
  photo: Photo;
  ogImage: string;
  keywords: string[];
  /** Section anchors for the "On this page" navigation, in reading order. */
  toc: { id: string; label: string }[];
  related: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "truck-fuel-control",
    seoTitle: "Truck Fuel Control in Tanzania: A Practical Guide",
    title: "How to control fuel on long-haul trucks",
    description:
      "Set a fuel allowance per route, plan filling stops, check every receipt and measure consumption. A practical guide for transporters in Tanzania.",
    excerpt:
      "Five steps that stop fuel losses before the truck leaves the yard: allowances in litres, planned filling stops, fuel orders and six receipt checks.",
    category: blogCategories.logistics,
    publishedAt: "2026-12-31",
    readingMinutes: 5,
    photo: logisticsPhotos.fuelTanker,
    ogImage: "/images/logistics/og-fuel-tanker-tanzania.jpg",
    keywords: [
      "truck fuel management",
      "fuel control Tanzania",
      "fleet fuel allowance",
      "fuel receipt checks",
      "litres per 100 km",
    ],
    toc: [
      { id: "set-an-allowance", label: "Set an allowance in litres" },
      { id: "filling-stops", label: "Decide the filling stops" },
      { id: "fuel-orders", label: "Issue an order for every fill" },
      { id: "receipt-checks", label: "Check each receipt" },
      { id: "measure-consumption", label: "Measure consumption" },
      { id: "in-odoo", label: "How this works in Odoo" },
    ],
    related: ["truck-trip-profit", "cross-border-truck-tracking"],
  },
  {
    slug: "cross-border-truck-tracking",
    seoTitle: "Cross-Border Truck Tracking from Dar es Salaam",
    title: "Cross-border trucking from Dar es Salaam: how to see where the days go",
    description:
      "See where the days go on trips to Zambia, DRC and Rwanda: split the trip into stages, record border times, check documents and use GPS geofences.",
    excerpt:
      "Round-trip days decide how many trips a truck can do in a year. Split each trip into stages, time the borders and let geofences record the hours.",
    category: blogCategories.logistics,
    publishedAt: "2026-12-31",
    readingMinutes: 5,
    photo: logisticsPhotos.darPort,
    ogImage: "/images/logistics/og-dar-port-aerial.jpg",
    keywords: [
      "cross-border truck tracking",
      "Dar es Salaam transit cargo",
      "border clearance times",
      "GPS geofence trucks",
      "Tanzania Zambia DRC trucking",
    ],
    toc: [
      { id: "trip-stages", label: "Split the trip into stages" },
      { id: "border-times", label: "Record more than one time at the border" },
      { id: "documents", label: "Check the documents before dispatch" },
      { id: "geofences", label: "Let geofences record the times" },
      { id: "monthly-review", label: "Review the delays every month" },
      { id: "in-odoo", label: "How this works in Odoo" },
    ],
    related: ["truck-fuel-control", "truck-trip-profit"],
  },
  {
    slug: "truck-trip-profit",
    seoTitle: "How to Calculate the Profit of a Truck Trip | PrimeSoft",
    title: "How to work out the profit of a truck trip",
    description:
      "A worked example of trip revenue, fuel, border, driver and fixed costs, the costs transporters often miss, and how to follow profit per trip in Odoo.",
    excerpt:
      "A worked example of revenue, direct costs and fixed costs per day, and why six extra days of waiting can wipe out most of a trip's profit.",
    category: blogCategories.logistics,
    publishedAt: "2026-12-31",
    readingMinutes: 5,
    photo: logisticsPhotos.semiTrailer,
    ogImage: "/images/logistics/og-semi-trailer-highway.jpg",
    keywords: [
      "truck trip profit",
      "transport costing",
      "profit per trip",
      "trucking business Tanzania",
      "multi-currency trip costs",
    ],
    toc: [
      { id: "worked-example", label: "A worked example" },
      { id: "missed-costs", label: "Costs that are easy to miss" },
      { id: "one-currency", label: "Use one currency" },
      { id: "invoice-promptly", label: "Invoice as soon as you can" },
      { id: "compare-trips", label: "Compare trips and act" },
      { id: "in-odoo", label: "How this works in Odoo" },
    ],
    related: ["cross-border-truck-tracking", "truck-fuel-control"],
  },
];

export const getPost = (slug: string) => blogPosts.find((post) => post.slug === slug);

export const getRelatedPosts = (post: BlogPost) =>
  post.related.map(getPost).filter((p): p is BlogPost => Boolean(p));

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
