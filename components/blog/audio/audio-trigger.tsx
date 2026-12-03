"use client";

import { Headphones } from "lucide-react";

interface AudioTriggerProps {
  onClick: () => void;
  hasError?: boolean;
}

export function AudioTrigger({ onClick, hasError = false }: AudioTriggerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-md border border-blog-divider px-3 py-1.5 text-sm text-blog-meta transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Headphones className="h-4 w-4" aria-hidden="true" />
      {hasError ? "Try again" : "Listen to this article"}
    </button>
  );
}
