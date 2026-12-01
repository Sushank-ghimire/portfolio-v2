import type { BlogPost } from "@/lib/blog/types";

import { BlogCard } from "./blog-card";

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-blog-divider px-6 py-14 text-center">
        <p className="font-medium text-blog-heading">No articles yet</p>
        <p className="mt-2 text-sm text-blog-body">
          Published articles will show up here.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-blog-divider">
      {posts.map((post) => (
        <li key={post.slug}>
          <BlogCard post={post} />
        </li>
      ))}
    </ul>
  );
}
