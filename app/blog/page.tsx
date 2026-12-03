import type { Metadata } from "next";
import { Suspense } from "react";

import { BlogList } from "@/components/blog/blog-list";
import { FilteredBlogList } from "@/components/blog/filtered-blog-list";
import { getAllPosts } from "@/lib/blog/posts";
import { SITE_URL } from "@/lib/site";

const BLOG_TITLE = "Blog";
const BLOG_DESCRIPTION =
  "Articles, technical notes, development experiences, and perspectives on software engineering.";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    siteName: "Sushank Ghimire",
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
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
