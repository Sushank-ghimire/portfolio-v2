import type { Metadata } from "next";
import { Suspense } from "react";

import { BlogList } from "@/components/blog/blog-list";
import { FilteredBlogList } from "@/components/blog/filtered-blog-list";
import { getAllPosts } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles, technical notes, development experiences, and thoughts on software engineering.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog",
    description:
      "Articles, technical notes, development experiences, and thoughts on software engineering.",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main id="main-content" className="blog-container min-h-screen pb-24 pt-14">
      <header className="mb-14 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-blog-heading sm:text-5xl">
          Blog
        </h1>

        <p className="mt-5 text-pretty text-base leading-8 text-blog-body sm:text-lg">
          Things I&apos;ve learned, built, and explored along my journey as a
          developer.
        </p>
      </header>

      <section aria-labelledby="all-articles">
        {/* useSearchParams needs Suspense; the fallback is the unfiltered list. */}
        <Suspense fallback={<BlogList posts={posts} />}>
          <FilteredBlogList posts={posts} />
        </Suspense>
      </section>
    </main>
  );
}
