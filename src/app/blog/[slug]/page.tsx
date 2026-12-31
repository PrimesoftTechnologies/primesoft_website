// src/app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Background from "@/components/background";
import Breadcrumbs from "@/components/breadcrumbs";
import JsonLd from "@/components/json-ld";
import Notify from "@/components/notify";
import PhotoCredit from "@/components/photo-credit";
import PostCard from "@/components/blog/post-card";
import { RightIcon } from "@/components/icons";
import { articleBodies } from "@/content/blog";
import { blogPosts, formatPostDate, getPost, getRelatedPosts } from "@/constants/blog";
import { absoluteUrl, contact, organizationJsonLd, siteName } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    authors: [{ name: siteName, url: absoluteUrl("/") }],
    openGraph: {
      type: "article",
      title: post.seoTitle,
      description: post.description,
      url,
      siteName,
      locale: "en_TZ",
      publishedTime: post.publishedAt,
      section: post.category.name,
      images: [{ url: post.ogImage, width: 1200, height: 630, alt: post.photo.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [post.ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const post = getPost((await params).slug);
  const Body = post ? articleBodies[post.slug] : undefined;
  if (!post || !Body) notFound();

  const related = getRelatedPosts(post);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <main>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${url}#article`,
              headline: post.title,
              name: post.seoTitle,
              description: post.description,
              image: absoluteUrl(post.ogImage),
              datePublished: post.publishedAt,
              dateModified: post.publishedAt,
              inLanguage: "en",
              articleSection: post.category.name,
              keywords: post.keywords.join(", "),
              mainEntityOfPage: url,
              author: { "@id": organizationJsonLd["@id"] },
              publisher: { "@id": organizationJsonLd["@id"] },
              about: { "@id": absoluteUrl("/solutions/transport-management-system#service") },
            },
            organizationJsonLd,
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Insights", item: absoluteUrl("/blog") },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />

      <Background className="pb-40 sm:pb-48">
        <div className="mx-auto max-w-4xl px-4 pt-32 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/blog" },
              { label: post.category.name },
            ]}
          />
          <Notify className="mt-8 w-fit border-primary-900 bg-primary-500/20">
            <span className="size-2 rounded-full bg-secondary-400" aria-hidden="true" />
            <span className="text-sm">{post.category.name}</span>
          </Notify>
          <h1 className="mt-6 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">{post.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
            <span className="font-semibold text-slate-200">{siteName}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
          </div>
        </div>
      </Background>

      <div className="relative bg-white px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <figure className="relative mx-auto -mt-32 max-w-6xl sm:-mt-40">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-100 shadow-[0_28px_70px_rgba(15,23,42,0.18)] sm:aspect-[2/1]">
            <Image src={post.photo.src} alt={post.photo.alt} fill priority sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-right text-slate-400">
            <PhotoCredit credit={post.photo.credit} />
          </figcaption>
        </figure>

        <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article className="min-w-0 max-w-3xl">
            <Body />
          </article>

          <aside className="lg:pt-1">
            <div className="space-y-6 lg:sticky lg:top-28">
              <nav aria-label="On this page" className="hidden rounded-[22px] border border-slate-200 bg-[#f8fafc] p-5 lg:block">
                <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">On this page</div>
                <ol className="mt-3 space-y-1 text-sm">
                  {post.toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="block rounded-lg px-2 py-1.5 text-slate-600 transition hover:bg-white hover:text-primary-700">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.05)]">
                <div className="relative h-28">
                  <Image src="/images/logistics/tanker-convoy-mbeya.webp" alt="" fill sizes="288px" className="object-cover" />
                  <div className="absolute inset-0 bg-linear-to-t from-[#182540] to-[#182540]/20" />
                  <div className="absolute bottom-3 left-5 text-xs font-semibold tracking-wide text-secondary-300 uppercase">Odoo solution</div>
                </div>
                <div className="p-5">
                  <div className="text-base font-bold text-slate-900">Transport Management System</div>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Orders, trucks, fuel, borders, workshop and invoices on one trip record in Odoo.
                  </p>
                  <Link
                    href="/solutions/transport-management-system"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3 hover:text-primary-700"
                  >
                    See how it works
                    <RightIcon className="size-4" />
                  </Link>
                </div>
              </div>

              <div className="rounded-[22px] bg-secondary-50 p-5">
                <div className="text-sm font-bold text-slate-900">Talk to a consultant</div>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">The first consultation is free.</p>
                <div className="mt-4 flex flex-col gap-2 text-sm font-semibold">
                  <Link href="/contact?service=transport-management#contact-form" className="text-primary-600 hover:text-primary-700">
                    Book a free demo →
                  </Link>
                  <a href={contact.phoneHref} className="text-slate-700 hover:text-primary-700">
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="related-title" className="bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs font-semibold tracking-wide text-secondary-600 uppercase">Related reading</div>
              <h2 id="related-title" className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                More guides for transporters
              </h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3">
              All insights
              <RightIcon className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
