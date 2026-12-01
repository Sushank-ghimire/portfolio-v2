import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import readingTime from "reading-time";

import type { BlogFrontmatter, BlogPost, BlogPostWithContent } from "./types";
import { isIsoDate, tagToSlug } from "./utils";

const BLOG_DIRECTORY = path.join(process.cwd(), "content/blog");

/** lowercase-words-separated-by-hyphens */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function getMdxFiles(): string[] {
  if (!fs.existsSync(BLOG_DIRECTORY)) return [];

  return fs.readdirSync(BLOG_DIRECTORY).filter((file) => {
    if (!file.endsWith(".mdx")) return false;

    // Keep listing and lookup consistent: a file that can't be opened by
    // getPostBySlug() must not appear in the list either.
    const slug = file.replace(/\.mdx$/, "");
    if (!SLUG_PATTERN.test(slug)) {
      console.warn(
        `[blog] Skipping "${file}": filename must be lowercase-with-hyphens.mdx`,
      );
      return false;
    }

    return true;
  });
}

function normalizeDate(value: unknown): unknown {
  return value instanceof Date ? value.toISOString().split("T")[0] : value;
}

function parseFrontmatter(
  data: Record<string, unknown>,
  filename: string,
): BlogFrontmatter {
  const date = normalizeDate(data.date);
  const updatedAt = normalizeDate(data.updatedAt);
  const errors: string[] = [];

  if (typeof data.title !== "string" || !data.title.trim()) {
    errors.push("title must be a non-empty string");
  }
  if (typeof data.description !== "string") {
    errors.push("description must be a string");
  }
  if (typeof date !== "string" || !isIsoDate(date)) {
    errors.push("date must be a valid YYYY-MM-DD date");
  }
  if (typeof data.category !== "string") {
    errors.push("category must be a string");
  }
  if (
    !Array.isArray(data.tags) ||
    !data.tags.every((tag) => typeof tag === "string")
  ) {
    errors.push("tags must be an array of strings");
  }
  if (typeof data.published !== "boolean") {
    errors.push("published must be a boolean");
  }
  if (
    updatedAt !== undefined &&
    (typeof updatedAt !== "string" || !isIsoDate(updatedAt))
  ) {
    errors.push("updatedAt must be a valid YYYY-MM-DD date");
  }

  if (errors.length > 0) {
    throw new Error(`Invalid frontmatter in ${filename}: ${errors.join("; ")}`);
  }

  return {
    title: data.title as string,
    description: data.description as string,
    date: date as string,
    category: data.category as string,
    tags: data.tags as string[],
    published: data.published as boolean,
    cover: typeof data.cover === "string" ? data.cover : undefined,
    updatedAt: updatedAt as string | undefined,
  };
}

function getPostFromFile(filename: string): BlogPostWithContent {
  const slug = filename.replace(/\.mdx$/, "");
  const source = fs.readFileSync(path.join(BLOG_DIRECTORY, filename), "utf8");
  const { data, content } = matter(source);

  return {
    ...parseFrontmatter(data, filename),
    slug,
    content,
    readingTime: readingTime(content).text,
  };
}

// cache() de-duplicates disk reads within a single render/build pass.
const getAllPostsWithContent = cache((): BlogPostWithContent[] =>
  getMdxFiles()
    .map(getPostFromFile)
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date)),
);

/** Published posts for list views. Content is stripped to keep payloads small. */
export function getAllPosts(): BlogPost[] {
  return getAllPostsWithContent().map(({ content: _content, ...post }) => post);
}

export function getPostBySlug(slug: string): BlogPostWithContent | null {
  if (!SLUG_PATTERN.test(slug)) return null;
  return getAllPostsWithContent().find((post) => post.slug === slug) ?? null;
}

export function getAllPostSlugs(): string[] {
  return getAllPostsWithContent().map((post) => post.slug);
}

export function getFeaturedPost(): BlogPost | null {
  return getAllPosts()[0] ?? null;
}

export interface TagSummary {
  name: string;
  slug: string;
  count: number;
}

/** Every tag used by a published post, most-used first, then alphabetical. */
export function getAllTags(): TagSummary[] {
  const tags = new Map<string, TagSummary>();

  for (const post of getAllPosts()) {
    for (const name of post.tags) {
      const slug = tagToSlug(name);
      if (!slug) continue;

      const existing = tags.get(slug);
      if (existing) existing.count += 1;
      else tags.set(slug, { name, slug, count: 1 });
    }
  }

  return [...tags.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );
}

export function getPostsByTagSlug(
  slug: string,
): { tag: TagSummary; posts: BlogPost[] } | null {
  const tag = getAllTags().find((item) => item.slug === slug);
  if (!tag) return null;

  const posts = getAllPosts().filter((post) =>
    post.tags.some((name) => tagToSlug(name) === slug),
  );

  return { tag, posts };
}
