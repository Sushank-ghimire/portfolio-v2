import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { ArticleLayout } from "@/components/blog/article-layout";
import { mdxComponents } from "@/components/blog/mdx-components";
import { mdxOptions } from "@/lib/blog/mdx";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog/posts";
import { getPostUrl } from "@/lib/blog/utils";
import { getTableOfContents } from "@/components/blog/toc";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: getPostUrl(post.slug),
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: new Date(`${post.date}T00:00:00.000Z`).toISOString(),
      ...(post.updatedAt && {
        modifiedTime: new Date(`${post.updatedAt}T00:00:00.000Z`).toISOString(),
      }),
      tags: post.tags,
      ...(post.cover ? { images: [post.cover] } : {}),
    },
    twitter: {
      card: post.cover ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      ...(post.cover ? { images: [post.cover] } : {}),
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const toc = getTableOfContents(post.content);

  return (
    <ArticleLayout
      title={post.title}
      description={post.description}
      date={post.date}
      updatedAt={post.updatedAt}
      category={post.category}
      readingTime={post.readingTime}
      tags={post.tags}
      toc={toc}
      cover={post.cover}
    >
      <MDXRemote
        source={post.content}
        options={{ mdxOptions }}
        components={mdxComponents}
      />
    </ArticleLayout>
  );
}
