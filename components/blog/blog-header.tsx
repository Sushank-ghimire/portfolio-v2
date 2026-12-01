"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/", match: null },
  { label: "Tags", href: "/blog/tags", match: "/blog/tags" },
  { label: "About", href: "/blog/about", match: "/blog/about" },
] as const;

function isActive(pathname: string, match: string | null) {
  if (!match) return false;
  return pathname === match || pathname.startsWith(`${match}/`);
}

export function BlogHeader() {
  const pathname = usePathname();

  const isBlogSection =
    pathname.startsWith("/blog") &&
    !pathname.startsWith("/blog/tags") &&
    !pathname.startsWith("/blog/about");

  return (
    <header className="sticky top-0 z-40 border-b border-blog-divider bg-background/80 backdrop-blur-md">
      <div className="blog-container flex h-14 items-center justify-between gap-4">
        <Link
          href="/blog"
          aria-label="Sushank Ghimire, blog home"
          className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="truncate text-sm font-semibold tracking-tight text-blog-heading">
            Sushank<span className="hidden sm:inline"> Ghimire</span>
          </span>

          <span aria-hidden="true" className="h-4 w-px bg-blog-divider" />

          <span
            className={
              isBlogSection
                ? "text-sm font-medium text-accent"
                : "text-sm text-blog-meta"
            }
          >
            Blog
          </span>
        </Link>

        <nav aria-label="Blog navigation">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.match);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "relative block rounded-md px-2.5 py-1.5 text-sm transition-colors sm:px-3",
                      "focus-visible:outline-2 focus-visible:outline-accent",
                      active
                        ? "font-medium text-blog-heading after:absolute after:inset-x-2.5 after:-bottom-3.25 after:h-0.5 after:rounded-full after:bg-accent sm:after:inset-x-3"
                        : "text-blog-meta hover:text-blog-heading",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
