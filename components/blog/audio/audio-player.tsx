import type { ReactNode } from "react";

export function AudioPlayer({ children }: { children: ReactNode }) {
  return (
    <div
      role="region"
      aria-label="Article audio player"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-sm flex-col gap-2 overflow-hidden rounded-xl border border-blog-divider bg-surface/95 p-2 pb-3 shadow-2xl backdrop-blur"
    >
      {children}
    </div>
  );
}
