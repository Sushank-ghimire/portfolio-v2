"use client";

import { useDesktopStore } from "@/store/desktop-store";
import { WindowId } from "./config/desktop-types";
import { WINDOW_CONFIG } from "./config/window-config";
import { PanelBottomClose, Power } from "lucide-react";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { useDesktopSounds } from "./audio/desktop-audio-provider";

const appIds: WindowId[] = [
  "about",
  "projects",
  "experience",
  "terminal",
  "contact",
  "settings",
];

export function DesktopTaskbar() {
  const {
    windows,
    activeWindow,
    restoreWindow,
    minimizeWindow,
    focusWindow,
    exitDeveloperMode,
  } = useDesktopStore(
    useShallow((state) => ({
      windows: state.windows,
      activeWindow: state.activeWindow,
      restoreWindow: state.restoreWindow,
      minimizeWindow: state.minimizeWindow,
      focusWindow: state.focusWindow,
      exitDeveloperMode: state.exitDeveloperMode,
    })),
  );

  const { playSound } = useDesktopSounds();

  const [confirmExit, setConfirmExit] = useState(false);

  // Confirmation expires after 4s
  useEffect(() => {
    if (!confirmExit) return;
    const timer = setTimeout(() => setConfirmExit(false), 4000);
    return () => clearTimeout(timer);
  }, [confirmExit]);

  const openApps = appIds.filter((id) => windows[id].isOpen);
  const visibleApps = openApps.filter((id) => !windows[id].isMinimized);

  const handleAppClick = (id: WindowId) => {
    const win = windows[id];

    if (win.isMinimized) {
      playSound("restore");
      restoreWindow(id);
    } else if (activeWindow === id) {
      playSound("minimize");
      minimizeWindow(id);
    } else {
      playSound("notification");
      focusWindow(id);
    }
  };

  const showDesktop = () => {
    playSound("minimize");
    visibleApps.forEach((id) => minimizeWindow(id));
  };

  const openCount = Object.values(windows).filter((w) => w.isOpen).length;

  // null on first render avoids a server/client hydration mismatch
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const time = now?.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now?.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <footer
      className="
        absolute inset-x-0 bottom-0 z-1000
        flex h-12 items-center justify-between
        border-t border-border bg-surface/90
        px-3 backdrop-blur-xl sm:px-4
        shadow-[0_-1px_0_rgba(255,255,255,0.02)]
      "
    >
      {/* Open apps */}
      <div
        role="toolbar"
        aria-label="Open windows"
        className="flex min-w-0 items-center gap-1 overflow-x-auto scrollbar:none [&::-webkit-scrollbar]:hidden"
      >
        {openApps.length === 0 && (
          <span className="px-2 font-mono text-[11px] text-muted-foreground">
            No windows open
          </span>
        )}

        {openApps.map((id) => {
          const config = WINDOW_CONFIG[id];
          const Icon = config.icon;
          const win = windows[id];

          const isActive = activeWindow === id && !win.isMinimized;
          const isMinimized = win.isMinimized;

          const hint = isMinimized
            ? "Restore"
            : isActive
              ? "Minimize"
              : "Focus";

          return (
            <button
              key={id}
              type="button"
              onClick={() => handleAppClick(id)}
              title={`${hint} ${config.title}`}
              aria-label={`${hint} ${config.title}`}
              aria-pressed={isActive}
              className={`
                taskbar-item-enter relative flex h-9 shrink-0 items-center gap-2
                rounded-lg border px-3 text-xs outline-none
                transition-colors duration-200
                focus-visible:ring-2 focus-visible:ring-accent/60
                ${
                  isActive
                    ? "border-accent/20 bg-accent-soft text-accent"
                    : isMinimized
                      ? "border-transparent text-muted-foreground hover:bg-surface-hover hover:text-muted"
                      : "border-transparent text-muted hover:bg-surface-hover hover:text-foreground"
                }
              `}
            >
              <Icon className={`h-4 w-4 ${isMinimized ? "opacity-60" : ""}`} />
              <span className="hidden sm:inline">{config.title}</span>

              {/* Minimized marker */}
              {isMinimized && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full border border-muted-foreground"
                />
              )}

              {/* Active indicator */}
              <span
                aria-hidden="true"
                className={`
                  absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-accent
                  transition-all duration-300
                  ${isActive ? "opacity-100 shadow-[0_0_8px_var(--accent)]" : "opacity-0"}
                `}
              />
            </button>
          );
        })}
      </div>

      {/* Right side */}
      <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={showDesktop}
          disabled={visibleApps.length === 0}
          title="Show desktop"
          aria-label="Show desktop (minimize all windows)"
          className="
            flex h-8 w-8 items-center justify-center rounded-lg
            text-muted outline-none transition-colors
            hover:bg-surface-hover hover:text-foreground
            focus-visible:ring-2 focus-visible:ring-accent/60
            disabled:pointer-events-none disabled:opacity-30
          "
        >
          <PanelBottomClose className="h-4 w-4" />
        </button>

        <span className="hidden h-4 w-px bg-border sm:block" />

        {/* Open windows count and current time */}
        <div className="hidden items-center gap-3 font-mono text-[11px] text-muted md:flex">
          <span>
            {openCount} {openCount === 1 ? "window" : "windows"}
          </span>
          <span className="h-3 w-px bg-border" />
          <span className="min-w-34 text-right" suppressHydrationWarning>
            {now ? `${date} · ${time}` : ""}
          </span>
        </div>

        <span className="hidden h-4 w-px bg-border sm:block" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              confirmExit ? exitDeveloperMode() : setConfirmExit(true)
            }
            aria-label="Exit developer mode"
            className="
              flex items-center gap-2 rounded-lg
              px-3 py-1.5 text-xs text-muted outline-none
              transition hover:bg-red-500/10 hover:text-red-400
              focus-visible:ring-2 focus-visible:ring-red-400/50
            "
          >
            <Power className="h-3.5 w-3.5" />
            <span>{confirmExit ? "Confirm" : "Exit"}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
