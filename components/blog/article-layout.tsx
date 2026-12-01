import Link from "next/link";
import type { ReactNode } from "react";

import { formatBlogDate, getTagUrl } from "@/lib/blog/utils";

import { ArticleToc, MobileToc } from "./article-toc";
import { ReadingProgress } from "./reading-progress";
import { TocItem } from "./toc";
import Image from "next/image";

interface ArticleLayoutProps {
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  category: string;
  readingTime: string;
  tags: string[];
  toc: TocItem[];
  cover?: string;
  children: ReactNode;
}

export function ArticleLayout({
  title,
  description,
  date,
  updatedAt,
  category,
  readingTime,
  tags,
  toc,
  cover,
  children,
}: ArticleLayoutProps) {
  const wasUpdated = updatedAt && updatedAt !== date;

  return (
    <>
      <ReadingProgress />

      <main
        id="main-content"
        className="blog-container min-h-screen pb-24 pt-10"
      >
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm text-blog-meta transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
          >
            ←
          </span>
          All articles
        </Link>

        <header className="mb-14 mt-10 max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-blog-meta">
            <span className="rounded-md bg-blog-tag px-2.5 py-1 text-xs font-medium text-blog-tag-foreground">
              {category}
            </span>

            <time dateTime={date}>{formatBlogDate(date)}</time>

            <span>{readingTime}</span>

            {wasUpdated && (
              <span>
                Updated{" "}
                <time dateTime={updatedAt}>{formatBlogDate(updatedAt)}</time>
              </span>
            )}
          </div>

          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-blog-heading sm:text-5xl">
            {title}
          </h1>

          <p className="mt-6 text-pretty text-base leading-8 text-blog-body sm:text-lg">
            {description}
          </p>

          {cover && (
            <div className="relative mt-8 aspect-1200/630 w-full overflow-hidden rounded-2xl border border-blog-divider bg-blog-tag">
              <Image
                src={cover}
                alt={title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 900px"
                className="object-cover"
              />
            </div>
          )}

          {tags.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tags">
              {tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={getTagUrl(tag)}
                    className="block rounded-md border border-blog-divider px-2.5 py-1 text-xs text-blog-meta transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,760px)_240px] xl:justify-between">
          <article className="blog-article min-w-0">
            <MobileToc items={toc} />

            {/* Typography comes from mdx-components, so the prose plugin isn't needed. */}
            <div className="blog-prose max-w-none">{children}</div>
          </article>

          <ArticleToc items={toc} />
        </div>

        <footer className="mt-20 border-t border-blog-divider pt-8">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm text-blog-meta transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
            >
              ←
            </span>
            Back to all articles
          </Link>
        </footer>
      </main>
    </>
  );
}
