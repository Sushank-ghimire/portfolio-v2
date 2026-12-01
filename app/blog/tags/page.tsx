import type { Metadata } from "next";
import Link from "next/link";

import { getAllTags } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse every article by topic.",
  alternates: { canonical: "/blog/tags" },
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <main id="main-content" className="blog-container min-h-screen pb-24 pt-14">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-blog-heading sm:text-5xl">
          Tags
        </h1>

        <p className="mt-5 text-pretty text-base leading-8 text-blog-body sm:text-lg">
          Browse articles by topic. Pick a tag to see everything written about
          it.
        </p>
      </header>

      {tags.length === 0 ? (
        <div className="rounded-xl border border-dashed border-blog-divider px-6 py-14 text-center">
          <p className="font-medium text-blog-heading">No tags yet</p>
          <p className="mt-2 text-sm text-blog-body">
            Tags appear here once an article is published.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tags.map((tag) => (
            <li key={tag.slug}>
              <Link
                href={`/blog?tags=${tag.slug}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-blog-divider px-5 py-4 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="font-medium text-blog-heading transition-colors group-hover:text-accent">
                  {tag.name}
                </span>

                <span className="rounded-md bg-blog-tag px-2 py-0.5 text-xs text-blog-tag-foreground">
                  {tag.count} {tag.count === 1 ? "article" : "articles"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
