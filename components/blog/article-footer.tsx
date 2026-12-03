import Link from "next/link";
import type { BlogPost } from "@/lib/blog/types";

type PostLink = Pick<BlogPost, "slug" | "title">;

interface ArticleFooterProps {
  newer?: PostLink;
  older?: PostLink;
}

const linkClass =
  "group block rounded-lg border border-blog-divider p-4 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function ArticleFooter({ newer, older }: ArticleFooterProps) {
  return (
    <footer className="mt-20 border-t border-blog-divider pt-8">
      {(newer || older) && (
        <nav
          aria-label="More articles"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {older ? (
            <Link href={`/blog/${older.slug}`} className={linkClass}>
              <span className="text-xs text-blog-meta">← Older</span>
              <span className="mt-1 block text-sm font-medium text-blog-heading transition-colors group-hover:text-accent">
                {older.title}
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" className="hidden sm:block" />
          )}

          {newer && (
            <Link
              href={`/blog/${newer.slug}`}
              className={`${linkClass} sm:text-right`}
            >
              <span className="text-xs text-blog-meta">Newer →</span>
              <span className="mt-1 block text-sm font-medium text-blog-heading transition-colors group-hover:text-accent">
                {newer.title}
              </span>
            </Link>
          )}
        </nav>
      )}

      <div className="mt-8 flex flex-col gap-4 text-sm text-blog-meta sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
          >
            ←
          </span>
          All articles
        </Link>

        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>© 2026 Sushank Ghimire</span>
          <span aria-hidden="true">·</span>
          <Link href="/" className="transition-colors hover:text-accent">
            Portfolio
          </Link>
        </p>
      </div>
    </footer>
  );
}
