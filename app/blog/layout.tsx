import type { ReactNode } from "react";

import { BlogHeader } from "@/components/blog/blog-header";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <BlogHeader />

      {children}
    </>
  );
}
