"use client";

import { DesktopBackground } from "./desktop-background";
import { DesktopDock } from "./desktop-dock";
import { DesktopTaskbar } from "./desktop-taskbar";
import { DesktopWindowManager } from "./desktop-window-manager";
import { useDesktopStore } from "@/store/desktop-store";

export function DeveloperPortfolio() {
  const hasOpenWindows = useDesktopStore((state) =>
    Object.values(state.windows).some((w) => w.isOpen && !w.isMinimized),
  );

  return (
    <main
      aria-label="Developer desktop"
      className="relative h-dvh w-full overflow-hidden bg-background"
    >
      <DesktopBackground />

      <div
        id="developer-desktop"
        className="absolute inset-x-0 bottom-12 top-0 isolate overflow-hidden"
      >
        <div
          aria-hidden={hasOpenWindows}
          className={`
            pointer-events-none absolute inset-0 flex flex-col
            items-center justify-center gap-2 text-center
            transition-opacity duration-300
            ${hasOpenWindows ? "opacity-0" : "opacity-100"}
          `}
        >
          <p className="font-mono text-xs text-accent">
            <span className="text-muted-foreground">~/sushank</span> $ ready
            <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-accent" />
          </p>
          <p className="text-sm text-muted">
            Open an app from the dock below to get started
          </p>
        </div>

        <DesktopWindowManager />
      </div>

      <DesktopDock />

      <DesktopTaskbar />
    </main>
  );
}
