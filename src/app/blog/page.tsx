// src/app/blog/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Background from "@/components/background";
import Breadcrumbs from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import Notify from "@/components/notify";
import PostCard from "@/components/blog/post-card";
import { RightIcon } from "@/components/icons";
import { blogCategories, blogPosts, formatPostDate } from "@/constants/blog";
import { absoluteUrl, organizationJsonLd, siteName } from "@/lib/site";

const title = "Insights: Odoo, Logistics & Business Guides | PrimeSoft";
const description =
  "Practical guides from PrimeSoft Technologies in Dar es Salaam on running transport, logistics and growing businesses with Odoo ERP.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title,
    description,
    url: "/blog",
    siteName,
    locale: "en_TZ",
    images: [{ url: "/images/logistics/og-transport-management.jpg", width: 1200, height: 630, alt: "Fuel tanker trucks on a Tanzanian highway" }],
  },
};

const categories = Object.values(blogCategories);

export default function BlogIndexPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@type": "Blog",
          "@id": `${absoluteUrl("/blog")}#blog`,
          name: `${siteName} Insights`,
          description,
          url: absoluteUrl("/blog"),
          publisher: organizationJsonLd,
          blogPost: blogPosts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.publishedAt,
            image: absoluteUrl(post.ogImage),
          })),
        }}
      />

      <Background className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 pt-32 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <Notify className="w-fit border-primary-900 bg-primary-500/20">
                <span className="size-2 rounded-full bg-secondary-400" aria-hidden="true" />
                <span className="text-sm">PrimeSoft Insights</span>
              </Notify>
              <h1 className="mt-6 text-4xl leading-tight font-bold sm:text-5xl">
                Practical Guides,{" "}
                <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">
                  Written in Dar es Salaam
                </span>
              </h1>
            </div>
            <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg lg:justify-self-end">
              Step-by-step methods for the problems our clients bring us, from controlling fuel and border delays to
              knowing what every trip really earns. Each guide works with or without Odoo.
            </p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Categories">
            {categories.map((category) => (
              <li key={category.slug}>
                <a
                  href={`#${category.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:border-secondary-400/60"
                >
                  {category.name}
                  <span className="rounded-full bg-secondary-500/25 px-2 text-xs text-secondary-200">
                    {blogPosts.filter((post) => post.category.slug === category.slug).length}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Background>

      {categories.map((category) => {
        const posts = blogPosts.filter((post) => post.category.slug === category.slug);
        const [featured, ...rest] = posts;
        if (!featured) return null;
        return (
          <section key={category.slug} id={category.slug} aria-labelledby={`${category.slug}-title`} className="scroll-mt-24 bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="text-xs font-semibold tracking-wide text-secondary-600 uppercase">Category</div>
                  <h2 id={`${category.slug}-title`} className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    {category.name}
                  </h2>
                </div>
                <Link
                  href="/solutions/transport-management-system"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-700 shadow-sm ring-1 ring-slate-200 transition-all hover:gap-3 hover:ring-primary-200"
                >
                  Odoo Transport Management System
                  <RightIcon className="size-4" />
                </Link>
              </div>

              <article className="group relative mt-10 grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.07)] transition duration-300 hover:border-primary-200 md:grid-cols-[1.15fr_1fr]">
                <div className="relative min-h-64 overflow-hidden md:min-h-[22rem]">
                  <Image
                    src={featured.photo.src}
                    alt={featured.photo.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 680px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-secondary-50 px-3 py-1 font-semibold text-secondary-700">Featured guide</span>
                    <span className="text-slate-400">
                      <time dateTime={featured.publishedAt}>{formatPostDate(featured.publishedAt)}</time> · {featured.readingMinutes} min read
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl leading-snug font-bold text-slate-900 sm:text-3xl">
                    <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-500">{featured.description}</p>
                  <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-primary-600 transition-all group-hover:gap-3" aria-hidden="true">
                    Read the guide
                    <RightIcon className="size-4" />
                  </span>
                </div>
              </article>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {rest.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
