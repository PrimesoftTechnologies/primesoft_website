// src/app/sitemap.ts — served at /sitemap.xml
import type { MetadataRoute } from "next";
import { blogPosts } from "@/constants/blog";
import { absoluteUrl } from "@/lib/site";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; lastModified?: string };

const pages: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions/transport-management-system", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/erp", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services/call-center", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/business-automation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/ai-solutions", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/custom-software", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/digital-transformation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/applications", priority: 0.6, changeFrequency: "monthly" },
  { path: "/why-us", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles: Entry[] = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.7,
    changeFrequency: "yearly",
    lastModified: post.publishedAt,
  }));
  return [...pages, ...articles].map(({ path, priority, changeFrequency, lastModified }) => ({
    url: absoluteUrl(path),
    priority,
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
  }));
}
