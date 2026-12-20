"use client";

import { useEffect, useMemo, useState } from "react";
import { TocItem } from "./toc";

interface ArticleTocProps {
  items: TocItem[];
}

/** Returns the id of the heading currently nearest the top of the viewport. */
function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const ids = useMemo(() => items.map((item) => item.id), [items]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        // First visible heading in document order wins; if none is visible
        // (long section), keep the previous one.
        const first = elements.find((el) => visible.has(el.id));
        if (first) setActiveId(first.id);
      },
      // Active zone: below the sticky offset, in the top third of the screen.
      { rootMargin: "-96px 0px -65% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

/** Sticky sidebar table of contents */
export function ArticleToc({ items }: ArticleTocProps) {
  const activeId = useActiveHeading(items);

  if (items.length === 0) return null;

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2">
        <p className="mb-4 text-sm font-semibold text-blog-heading">
          On this page
        </p>

        <nav aria-label="Table of contents">
          <ul className="border-l border-blog-divider scrollbar-custom">
            {items.map((item) => {
              const isActive = item.id === activeId;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={[
                      "-ml-px block border-l-2 py-1.5 text-sm leading-5 transition-colors",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      item.level === 3 ? "pl-8" : "pl-4",
                      isActive
                        ? "border-accent font-medium text-accent"
                        : "border-transparent text-blog-meta hover:border-blog-divider hover:text-blog-heading",
                    ].join(" ")}
                  >
                    {item.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

/** Collapsible table of contents for screens below xl, where the sidebar is hidden. */
export function MobileToc({ items }: ArticleTocProps) {
  if (items.length === 0) return null;

  return (
    <details className="group mb-10 rounded-xl border border-blog-divider xl:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-medium text-blog-heading [&::-webkit-details-marker]:hidden">
        On this page
        <span
          aria-hidden="true"
          className="text-blog-meta transition-transform group-open:rotate-180"
        >
          ▾
        </span>
      </summary>

      <nav
        aria-label="Table of contents"
        className="border-t border-blog-divider px-4 py-3"
      >
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
              <a
                href={`#${item.id}`}
                className="block py-1.5 text-sm text-blog-meta transition-colors hover:text-accent"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
