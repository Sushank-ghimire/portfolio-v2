"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import type { BlogPost } from "@/lib/blog/types";
import { tagToSlug } from "@/lib/blog/utils";

import { BlogList } from "./blog-list";

interface FilteredBlogListProps {
  posts: BlogPost[];
}

const clearClass =
  "text-sm text-blog-meta underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function FilteredBlogList({ posts }: FilteredBlogListProps) {
  const activeSlug = useSearchParams().get("tags");

  const filtered = activeSlug
    ? posts.filter((post) =>
        post.tags.some((tag) => tagToSlug(tag) === activeSlug),
      )
    : posts;

  // Display name comes from the posts ("Full-Stack"), falling back to the slug.
  const activeName = activeSlug
    ? (posts
        .flatMap((post) => post.tags)
        .find((tag) => tagToSlug(tag) === activeSlug) ?? activeSlug)
    : null;

  return (
    <>
      <div className="flex items-baseline justify-between gap-4 border-b border-blog-divider pb-4">
        <h2
          id="all-articles"
          className="text-base font-semibold text-blog-heading"
        >
          {activeName ? "Filtered articles" : "All articles"}
          <span className="ml-2 font-normal text-blog-meta">
            {filtered.length}
          </span>
        </h2>

        <span className="text-xs text-blog-meta">Newest first</span>
      </div>

      {activeName && (
        <div
          role="status"
          className="flex flex-wrap items-center gap-3 border-b border-blog-divider py-4"
        >
          <span className="text-sm text-blog-meta">Tag</span>

          <span className="rounded-md bg-blog-tag px-2.5 py-1 text-sm text-blog-tag-foreground">
            {activeName}
          </span>

          <Link href="/blog" scroll={false} className={clearClass}>
            Clear filter
          </Link>
        </div>
      )}

      {activeName && filtered.length === 0 ? (
        <div className="py-14 text-center">
          <p className="font-medium text-blog-heading">
            No articles with this tag
          </p>
          <p className="mt-2 text-sm text-blog-body">
            <Link href="/blog" className={clearClass}>
              Clear filter
            </Link>{" "}
            to see everything.
          </p>
        </div>
      ) : (
        <BlogList posts={filtered} />
      )}
    </>
  );
}
