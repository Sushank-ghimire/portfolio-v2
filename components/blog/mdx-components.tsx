import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

const cx = (...classes: Array<string | false | undefined>) =>
  classes.filter(Boolean).join(" ");

export const mdxComponents: MDXComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1
      {...props}
      className="mb-6 mt-10 scroll-mt-24 text-balance text-3xl font-bold tracking-tight text-blog-heading"
    />
  ),

  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      {...props}
      className="group mb-4 mt-14 scroll-mt-24 border-b border-blog-divider pb-3 text-2xl font-semibold tracking-tight text-blog-heading"
    />
  ),

  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      {...props}
      className="group mb-3 mt-10 scroll-mt-24 text-xl font-semibold tracking-tight text-blog-heading"
    />
  ),

  h4: (props: ComponentPropsWithoutRef<"h4">) => (
    <h4
      {...props}
      className="mb-2 mt-8 scroll-mt-24 text-lg font-semibold text-blog-heading"
    />
  ),

  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p {...props} className="my-5 text-base leading-8 text-blog-body" />
  ),

  a: ({
    href = "",
    className,
    children,
    ...props
  }: ComponentPropsWithoutRef<"a">) => {
    // Anchors injected by rehype-autolink-headings wrap the heading text.
    if (className?.includes("heading-anchor")) {
      return (
        <a
          href={href}
          {...props}
          className="text-inherit no-underline after:ml-2 after:text-accent after:opacity-0 after:transition-opacity after:content-['#'] hover:after:opacity-100 focus-visible:after:opacity-100"
        >
          {children}
        </a>
      );
    }

    const linkClass =
      "font-medium text-blog-link underline decoration-blog-link/30 underline-offset-4 transition-colors hover:text-blog-link-hover hover:decoration-current";

    if (/^https?:\/\//.test(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
          className={linkClass}
        >
          {children}
        </a>
      );
    }

    if (href.startsWith("/")) {
      return (
        <Link href={href} className={linkClass}>
          {children}
        </Link>
      );
    }

    // #hash and mailto: links
    return (
      <a href={href} {...props} className={linkClass}>
        {children}
      </a>
    );
  },

  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong {...props} className="font-semibold text-blog-heading" />
  ),

  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      {...props}
      className="my-6 list-disc space-y-2 pl-6 leading-8 text-blog-body marker:text-accent"
    />
  ),

  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      {...props}
      className="my-6 list-decimal space-y-2 pl-6 leading-8 text-blog-body marker:text-accent"
    />
  ),

  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li {...props} className="pl-1" />
  ),

  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      {...props}
      className="my-8 border-l-2 border-quote-border pl-5 italic text-blog-body [&>p]:my-2"
    />
  ),

  // Block code (from rehype-pretty-code) carries data-language and must be left
  // alone, otherwise it would inherit the inline pill styling.
  code: (props: ComponentPropsWithoutRef<"code">) => {
    const isBlock = "data-language" in (props as Record<string, unknown>);

    if (isBlock) return <code {...props} />;

    return (
      <code
        {...props}
        className="rounded-md bg-blog-inline px-1.5 py-0.5 font-mono text-[0.875em] text-accent"
      />
    );
  },

  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      {...props}
      className={cx(
        "my-8 overflow-x-auto rounded-xl border border-blog-divider bg-[#0d1117] py-4 font-mono text-sm leading-7 text-[#e6edf3]",
        "[&_code]:grid [&_code]:min-w-full [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit",
        "**:data-line:px-5 **:data-highlighted-line:bg-white/5",
        "[figcaption+&]:mt-0 [figcaption+&]:rounded-t-none",
      )}
    />
  ),

  figcaption: (props: ComponentPropsWithoutRef<"figcaption">) => (
    <figcaption
      {...props}
      className="mt-8 rounded-t-xl border border-b-0 border-blog-divider bg-blog-tag px-5 py-2 font-mono text-xs text-blog-meta"
    />
  ),

  img: ({ alt = "", ...props }: ComponentPropsWithoutRef<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      loading="lazy"
      decoding="async"
      {...props}
      className="my-8 h-auto max-w-full rounded-xl border border-blog-divider"
    />
  ),

  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-blog-divider">
      <table {...props} className="w-full border-collapse text-left text-sm" />
    </div>
  ),

  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      {...props}
      className="border-b border-blog-divider bg-blog-tag px-4 py-3 font-semibold text-blog-heading"
    />
  ),

  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      {...props}
      className="border-b border-blog-divider px-4 py-3 text-blog-body"
    />
  ),

  hr: () => <hr className="my-12 border-blog-divider" />,
};
