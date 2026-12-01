import Link from "next/link";

import type { BlogPost } from "@/lib/blog/types";
import { formatBlogDate, getPostUrl, getTagUrl } from "@/lib/blog/utils";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group relative -mx-4 rounded-xl px-4 py-7 transition-colors hover:bg-blog-tag/40 motion-reduce:transition-none">
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blog-meta">
        <span className="font-medium text-accent">{post.category}</span>

        <time dateTime={post.date}>{formatBlogDate(post.date)}</time>

        <span>{post.readingTime}</span>
      </div>

      <h2 className="text-balance text-xl font-semibold tracking-tight text-blog-heading">
        {/* Stretched link: the whole card is clickable, but only the title is a link for screen readers. */}
        <Link
          href={getPostUrl(post.slug)}
          className="transition-colors after:absolute after:inset-0 after:rounded-xl group-hover:text-accent focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
        >
          {post.title}
        </Link>
      </h2>

      <p className="mt-3 max-w-2xl text-pretty text-sm leading-7 text-blog-body">
        {post.description}
      </p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>
              {/* relative z-10 lifts the tag above the card's stretched link */}
              <Link
                href={getTagUrl(tag)}
                className="relative z-10 block rounded-md bg-blog-tag px-2 py-1 text-xs text-blog-tag-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>

        <span
          aria-hidden="true"
          className="shrink-0 text-sm text-blog-meta transition-colors group-hover:text-accent"
        >
          Read article
          <span className="ml-1 inline-block transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
