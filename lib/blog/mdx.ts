import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

type MdxOptions = NonNullable<
  NonNullable<MDXRemoteProps["options"]>["mdxOptions"]
>;

export const mdxOptions: MdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [
    // Must run before autolink so headings already have ids.
    rehypeSlug,
    [
      rehypeAutolinkHeadings,
      {
        behavior: "wrap",
        // Lets <a> in mdx-components tell heading anchors from normal links.
        properties: { className: ["heading-anchor"] },
      },
    ],
    [
      rehypePrettyCode,
      {
        theme: "github-dark",
        keepBackground: false,
      },
    ],
  ],
};
