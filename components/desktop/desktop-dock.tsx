"use client";

import { useDesktopStore } from "@/store/desktop-store";
import { WINDOW_CONFIG } from "./config/window-config";
import { WindowId } from "./config/desktop-types";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@animate-ui/react/primitives/tooltip";
import { useDesktopSounds } from "./audio/desktop-audio-provider";

const dockApps: WindowId[] = [
  "about",
  "projects",
  "experience",
  "terminal",
  "contact",
  "settings",
];

/* The tooltip renders in a portal */
const TOOLTIP_CLASS =
  "z-[1100] rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground shadow-lg";

export function DesktopDock() {
  const { openWindow, minimizeWindow, windows } = useDesktopStore();
  const { playSound } = useDesktopSounds();

  const hasMaximized = useDesktopStore((s) =>
    Object.values(s.windows).some(
      (w) => w.isOpen && !w.isMinimized && w.isMaximized,
    ),
  );

  const hasVisibleWindow = useDesktopStore((s) =>
    Object.values(s.windows).some((w) => w.isOpen && !w.isMinimized),
  );

  return (
    <TooltipProvider openDelay={150}>
      <nav
        aria-label="Application launcher"
        aria-hidden={hasMaximized}
        inert={hasMaximized}
        className={`
          dock-enter absolute bottom-16 left-1/2 z-100
          flex -translate-x-1/2 items-center gap-1.5
          rounded-2xl border border-border
          bg-surface/85 p-2 shadow-2xl backdrop-blur-xl
          ring-1 ring-inset ring-white/3
          transition-[opacity,scale] duration-300 ease-out
          ${hasMaximized ? "pointer-events-none scale-95 opacity-0" : ""}
          ${hasVisibleWindow ? "max-lg:pointer-events-none max-lg:scale-95 max-lg:opacity-0" : ""}
        `}
      >
        {dockApps.map((id) => {
          const config = WINDOW_CONFIG[id];
          const Icon = config.icon;
          const { isOpen, isMinimized } = windows[id];
          const isVisible = isOpen && !isMinimized;

          const action = isVisible
            ? "Minimize"
            : isMinimized
              ? "Restore"
              : "Open";

          return (
            <Tooltip key={id} side="top" sideOffset={10}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => {
                    if (isVisible) {
                      minimizeWindow(id);
                      playSound("minimize");
                    } else {
                      openWindow(id);
                      playSound("click");
                    }
                  }}
                  aria-label={`${action} ${config.title}`}
                  data-open={isOpen}
                  className={`
                    dock-item group relative flex h-11 w-11
                    items-center justify-center rounded-xl
                    text-muted outline-none
                    transition-[transform,background-color,color] duration-200
                    hover:bg-accent-soft hover:text-accent
                    focus-visible:bg-accent-soft focus-visible:text-accent
                    focus-visible:ring-2 focus-visible:ring-accent/60
                    active:scale-90
                    data-[open=true]:text-foreground
                    ${
                      id === "settings"
                        ? "ml-2 before:absolute before:-left-2 before:top-1/2 before:h-6 before:w-px before:-translate-y-1/2 before:bg-border"
                        : ""
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />

                  {/* Open indicator */}
                  <span
                    aria-hidden="true"
                    className={`
                      absolute -bottom-1 h-1 rounded-full bg-accent
                      transition-all duration-300
                      ${
                        isOpen
                          ? "w-3 opacity-100 shadow-[0_0_8px_var(--accent)]"
                          : "w-0 opacity-0"
                      }
                    `}
                  />
                </button>
              </TooltipTrigger>

              <TooltipContent className={TOOLTIP_CLASS}>
                {config.title}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </nav>
    </TooltipProvider>
  );
}
