import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/lib/blog/types";
import { formatBlogDate } from "@/lib/blog/utils";

interface WritingProps {
  post: BlogPost;
}

export function Writing({ post }: WritingProps) {
  const hasCover = Boolean(post.cover);

  return (
    <article
      className="
        group/item
        relative
        rounded-sm
        lg:p-4
        lg:cursor-pointer
        lg:transition-[opacity,background-color]
        lg:duration-300
        lg:group-hover/list:opacity-50
        lg:hover:opacity-100!
        lg:hover:bg-accent/5
      "
    >
      <div
        className={`
          grid grid-cols-1 items-start gap-4
          ${hasCover ? "md:grid-cols-[minmax(0,1fr)_138px]" : ""}
        `}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h3 className="mt-2">
            <Link
              href={`/blog/${post.slug}`}
              className="
                inline-flex items-center gap-1.5
                text-base font-medium text-foreground
                transition-colors duration-200
                group-hover/item:text-accent
                focus-visible:outline-none
                focus-visible:text-accent
                after:absolute after:inset-0 after:rounded-sm
                focus-visible:after:ring-2 focus-visible:after:ring-accent/60
              "
            >
              {post.title}
              <span
                aria-hidden="true"
                className="
                  inline-block text-sm
                  transition-colors duration-200
                  md:transition-transform
                  md:group-hover/item:-translate-y-0.5
                  md:group-hover/item:translate-x-0.5
                "
              >
                ↗
              </span>
            </Link>
          </h3>

          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            {post.description}
          </p>

          {post.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <li key={tag}>
                  <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {tag}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Cover: only rendered when the post has one */}
        {hasCover && (
          <div
            aria-hidden="true"
            className="
              relative order-first aspect-16/10 w-full overflow-hidden
              rounded-sm border border-border bg-surface
              md:order-0
            "
          >
            <Image
              src={post.cover!}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 138px"
              className="
                object-cover
                md:transition md:duration-500 md:ease-out
                md:group-hover/item:scale-[1.04]
              "
            />

            <div className="absolute inset-0 bg-slate-950/0 md:transition-colors md:duration-300 md:group-hover/item:bg-slate-950/10" />
          </div>
        )}
      </div>
    </article>
  );
}
