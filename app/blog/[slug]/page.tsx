import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { ArticleLayout } from "@/components/blog/article-layout";
import { mdxComponents } from "@/components/blog/mdx-components";
import { mdxOptions } from "@/lib/blog/mdx";
import { getAllPosts, getAllPostSlugs, getPostBySlug } from "@/lib/blog/posts";
import { getPostUrl } from "@/lib/blog/utils";
import { getTableOfContents } from "@/components/blog/toc";
import { SITE_URL } from "@/lib/site";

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
    return {
      title: "Article not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical = `${SITE_URL}${getPostUrl(post.slug)}`;

  const publishedTime = new Date(`${post.date}T00:00:00.000Z`).toISOString();

  const modifiedTime = new Date(
    `${post.updatedAt ?? post.date}T00:00:00.000Z`,
  ).toISOString();

  const coverImage = post.cover
    ? new URL(post.cover, SITE_URL).toString()
    : undefined;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,

    alternates: {
      canonical,
    },

    openGraph: {
      type: "article",
      url: canonical,
      siteName: "Sushank Ghimire",
      title: post.title,
      description: post.description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(post.tags?.length ? { tags: post.tags } : {}),
      ...(coverImage ? { images: [{ url: coverImage }] } : {}),
    },

    twitter: {
      card: coverImage ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      ...(coverImage ? { images: [coverImage] } : {}),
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

  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index < posts.length - 1 ? posts[index + 1] : undefined;

  const articleUrl = `${SITE_URL}${getPostUrl(post.slug)}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    headline: post.title,
    description: post.description,
    ...(post.cover
      ? { image: [new URL(post.cover, SITE_URL).toString()] }
      : {}),

    datePublished: new Date(`${post.date}T00:00:00.000Z`).toISOString(),

    dateModified: new Date(
      `${post.updatedAt ?? post.date}T00:00:00.000Z`,
    ).toISOString(),
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sushank Ghimire",
      url: SITE_URL,
    },
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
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
        newer={newer && { slug: newer.slug, title: newer.title }}
        older={older && { slug: older.slug, title: older.title }}
      >
        <MDXRemote
          source={post.content}
          options={{ mdxOptions }}
          components={mdxComponents}
        />
      </ArticleLayout>
    </>
  );
}
