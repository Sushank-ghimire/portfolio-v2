"use client";

import { useEffect, useState } from "react";
import { Power, AppWindow, Keyboard, X, ExternalLink } from "lucide-react";
import { WindowContent } from "@/components/desktop/window-content";
import { useDesktopStore } from "@/store/desktop-store";
import { WINDOW_CONFIG } from "@/components/desktop/config/window-config";
import type { WindowId } from "@/components/desktop/config/desktop-types";
import { useShallow } from "zustand/shallow";
import { SoundSettings } from "./components/sound-settings";
import { StartupSettings } from "./components/startup-settings";
import { useDesktopSounds } from "../../audio/desktop-audio-provider";

const APP_IDS = (Object.keys(WINDOW_CONFIG) as WindowId[]).filter(
  (id) => id !== "settings",
);

const SHORTCUTS = [
  { keys: "Double-click title bar", action: "Maximize or restore a window" },
  { keys: "Tab", action: "Autocomplete in the terminal" },
  { keys: "↑ / ↓", action: "Browse terminal history" },
  { keys: "Ctrl + L", action: "Clear the terminal" },
];

function SectionTitle({
  icon: Icon,
  children,
}: {
  icon: typeof Power;
  children: string;
}) {
  return (
    <h3 className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
      <Icon className="h-3.5 w-3.5 text-accent" />
      {children}
    </h3>
  );
}

export function SettingsWindow() {
  const { windows, openWindow, exitDeveloperMode, closeWindow } =
    useDesktopStore(
      useShallow((s) => ({
        windows: s.windows,
        openWindow: s.openWindow,
        closeWindow: s.closeWindow,
        exitDeveloperMode: s.exitDeveloperMode,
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

  const openIds = APP_IDS.filter((id) => windows[id].isOpen);

  return (
    <WindowContent
      eyebrow="06 / Preferences"
      title="Developer settings."
      description="Manage your interactive portfolio experience."
    >
      <div className="@container space-y-8">
        {/* Windows */}
        <section aria-labelledby="settings-windows" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span id="settings-windows">
              <SectionTitle icon={AppWindow}>Windows</SectionTitle>
            </span>

            <button
              type="button"
              disabled={openIds.length === 0}
              onClick={() => {
                playSound("close");
                openIds.forEach((id) => closeWindow(id));
              }}
              className="rounded-lg px-2.5 py-1 text-xs text-muted outline-none transition hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-30"
            >
              Close all
            </button>
          </div>

          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background">
            {APP_IDS.map((id) => {
              const config = WINDOW_CONFIG[id];
              const Icon = config.icon;
              const win = windows[id];
              const status = !win.isOpen
                ? "Closed"
                : win.isMinimized
                  ? "Minimized"
                  : "Open";

              return (
                <li key={id} className="flex items-center gap-3 px-4 py-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      win.isOpen
                        ? "bg-accent-soft text-accent"
                        : "bg-surface-hover/50 text-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-foreground">
                      {config.title}
                    </span>
                    <span
                      className={`block font-mono text-[11px] ${
                        win.isOpen ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      {status}
                    </span>
                  </span>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        playSound("open");
                        openWindow(id);
                      }}
                      aria-label={`${win.isOpen ? "Focus" : "Open"} ${config.title}`}
                      title={win.isOpen ? "Focus" : "Open"}
                      className="rounded-md p-2 text-muted outline-none transition hover:bg-surface-hover hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/60"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>

                    {win.isOpen && (
                      <button
                        type="button"
                        onClick={() => {
                          playSound("close");
                          closeWindow(id);
                        }}
                        aria-label={`Close ${config.title}`}
                        title="Close"
                        className="rounded-md p-2 text-muted outline-none transition hover:bg-red-500/10 hover:text-red-400 focus-visible:ring-2 focus-visible:ring-red-400/50"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Shortcuts */}
        <section aria-labelledby="settings-shortcuts" className="space-y-3">
          <span id="settings-shortcuts">
            <SectionTitle icon={Keyboard}>Shortcuts</SectionTitle>
          </span>

          <dl className="grid grid-cols-1 gap-2 mt-3 @md:grid-cols-2">
            {SHORTCUTS.map(({ keys, action }) => (
              <div
                key={keys}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3"
              >
                <dd className="text-xs text-muted">{action}</dd>
                <dt className="shrink-0 rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-foreground">
                  {keys}
                </dt>
              </div>
            ))}
          </dl>
        </section>

        {/* Sound preferences */}
        <SoundSettings />

        {/* Startup preferences */}
        <StartupSettings />

        {/* Environment */}
        <section
          aria-labelledby="settings-env"
          className="space-y-3 border-t border-border pt-6"
        >
          <span id="settings-env">
            <SectionTitle icon={Power}>Developer environment</SectionTitle>
          </span>

          <div className="rounded-xl border border-border bg-background p-4 mt-3">
            <p className="text-sm font-medium text-foreground">
              You&apos;re exploring the developer portfolio
            </p>
            <p className="mt-1 text-xs text-muted">
              Exiting returns you to the standard portfolio. Open windows and
              terminal history won&apos;t be kept.
            </p>

            <button
              type="button"
              onClick={() => {
                if (confirmExit) {
                  playSound("close");
                  exitDeveloperMode();
                } else {
                  setConfirmExit(true);
                }
              }}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-red-400/50 active:scale-[0.99] ${
                confirmExit
                  ? "border-red-500/40 bg-red-500/20 text-red-300"
                  : "border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/15"
              }`}
            >
              <Power className="h-4 w-4" />
              {confirmExit ? "Click again to confirm" : "Exit Developer Mode"}
            </button>
          </div>
        </section>
      </div>
    </WindowContent>
  );
}
