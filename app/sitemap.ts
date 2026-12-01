import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/blog/posts";
import { getPostUrl } from "@/lib/blog/utils";
import { SITE_URL } from "@/lib/site";

// Generated at build time. Publishing a post (published: true) and deploying
export const dynamic = "force-static";

const toDate = (isoDate: string) => new Date(`${isoDate}T00:00:00Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const latestChange = posts.length
    ? new Date(
        Math.max(...posts.map((p) => toDate(p.updatedAt ?? p.date).getTime())),
      )
    : undefined;

  const mainRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  // Blog: fixed pages
  const blogRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestChange,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog/about`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/blog/tags`,
      lastModified: latestChange,
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}${getPostUrl(post.slug)}`,
    lastModified: toDate(post.updatedAt ?? post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...mainRoutes, ...blogRoutes, ...postRoutes];
}
