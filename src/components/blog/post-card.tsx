import Image from "next/image";
import Link from "next/link";
import { RightIcon } from "@/components/icons";
import { formatPostDate, type BlogPost } from "@/constants/blog";

type PostCardProps = {
  post: BlogPost;
  /** Heading level for the card title, so cards fit the page outline. */
  headingLevel?: "h2" | "h3";
  priority?: boolean;
};

const PostCard = ({ post, headingLevel = "h3", priority = false }: PostCardProps) => {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={post.photo.src}
          alt={post.photo.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/35 to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-secondary-700 shadow-sm">
          {post.category.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="text-xs text-slate-400">
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> · {post.readingMinutes} min read
        </div>
        <Heading className="mt-2 text-lg leading-snug font-bold text-slate-900">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-3 text-sm leading-6 text-slate-500">{post.excerpt}</p>
        <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-primary-600 transition-all group-hover:gap-3" aria-hidden="true">
          Read the guide
          <RightIcon className="size-4" />
        </span>
      </div>
    </article>
  );
};

export default PostCard;
