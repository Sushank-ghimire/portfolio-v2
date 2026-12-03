"use client";

import type { ReactNode } from "react";
import { DeveloperPortfolio } from "@/components/desktop/developer-portfolio";
import { useDesktopStore } from "@/store/desktop-store";

export function PortfolioMode({ standard }: { standard: ReactNode }) {
  const isDeveloperMode = useDesktopStore((state) => state.isDeveloperMode);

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
