import Link from "next/link";
import { getAllPosts } from "@/lib/blog/posts";
import { Writing } from "./writing/writing-list";
import { SectionHeading } from "./section-heading";

export function WritingSection() {
  const posts = getAllPosts().slice(0, 2);

  if (posts.length === 0) return null;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="mt-32 scroll-mt-24"
    >
      <SectionHeading id="writing-heading">Writing</SectionHeading>

      <div className="group/list space-y-16">
        {posts.map((post) => (
          <Writing key={post.slug} post={post} />
        ))}
      </div>

      <div className="flex flex-row gap-2 pt-6">
        <Link
          href="/blog"
          className="
            group
            inline-flex items-center gap-2
            font-bold text-md text-foreground
            transition-colors duration-200
            hover:text-accent
          "
        >
          Explore all writings
          <span
            aria-hidden="true"
            className="
              inline-block
              font-medium
              transition-transform
              duration-200
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
            "
          >
            ↗
          </span>
        </Link>
      </div>
    </section>
  );
}
