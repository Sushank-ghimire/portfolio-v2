"use client";

import { StandardPortfolio } from "./standard-portfolio";
import { DeveloperPortfolio } from "@/components/desktop/developer-portfolio";
import { useDesktopStore } from "@/store/desktop-store";

export function PortfolioMode() {
  const isDeveloperMode = useDesktopStore((state) => state.isDeveloperMode);

  if (isDeveloperMode) {
    return (
      <div
        key={"developer"}
        data-mode={"developer"}
        className="mode-enter min-h-screen"
      >
        <DeveloperPortfolio />
      </div>
    );
  }

  return <StandardPortfolio />;
}
