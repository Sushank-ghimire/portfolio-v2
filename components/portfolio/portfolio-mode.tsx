"use client";

import { useEffect, type ReactNode } from "react";
import { DeveloperPortfolio } from "@/components/desktop/developer-portfolio";
import { useDesktopStore } from "@/store/desktop-store";
import { BlogPost } from "@/lib/blog/types";

interface PortfolioModeProps {
  standard: ReactNode;
  initialBlogs: BlogPost[];
}

export function PortfolioMode({ standard, initialBlogs }: PortfolioModeProps) {
  const isDeveloperMode = useDesktopStore((state) => state.isDeveloperMode);

  const setBlogs = useDesktopStore((state) => state.setBlogs);

  useEffect(() => {
    setBlogs(initialBlogs);
  }, [initialBlogs, setBlogs]);

  if (isDeveloperMode) {
    return (
      <div
        key="developer"
        data-mode="developer"
        className="mode-enter min-h-screen"
      >
        <DeveloperPortfolio />
      </div>
    );
  }

  return <>{standard}</>;
}
