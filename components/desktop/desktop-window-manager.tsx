"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { DesktopWindow } from "./desktop-window";
import { WindowId } from "./config/desktop-types";
import { useDesktopStore } from "@/store/desktop-store";
import { useShallow } from "zustand/shallow";

function WindowSkeleton() {
  return (
    <div className="space-y-3 p-6" aria-busy="true" aria-label="Loading window">
      <div className="h-4 w-1/3 animate-pulse rounded bg-surface-hover" />
      <div className="h-3 w-2/3 animate-pulse rounded bg-surface-hover/70" />
      <div className="h-3 w-1/2 animate-pulse rounded bg-surface-hover/70" />
    </div>
  );
}

/* Wraps a lazy import of a named export with the shared loading skeleton. */
const lazyWindow = (importer: () => Promise<ComponentType>) =>
  dynamic(importer, { loading: WindowSkeleton });

/* One entry per window */
const WINDOW_COMPONENTS: Record<WindowId, ComponentType> = {
  about: lazyWindow(() =>
    import("./windows/about-window").then((m) => m.AboutWindow),
  ),
  projects: lazyWindow(() =>
    import("./windows/projects-window").then((m) => m.ProjectsWindow),
  ),
  experience: lazyWindow(() =>
    import("./windows/experience-window").then((m) => m.ExperienceWindow),
  ),
  terminal: lazyWindow(() =>
    import("./windows/terminal/terminal-window").then((m) => m.TerminalWindow),
  ),
  contact: lazyWindow(() =>
    import("./windows/contact-window").then((m) => m.ContactWindow),
  ),
  settings: lazyWindow(() =>
    import("./windows/settings/settings-window").then((m) => m.SettingsWindow),
  ),
};

const WINDOW_IDS = Object.keys(WINDOW_COMPONENTS) as WindowId[];

export function DesktopWindowManager() {
  const { windows } = useDesktopStore(
    useShallow((s) => ({ windows: s.windows })),
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {WINDOW_IDS.map((id) => {
        if (!windows[id].isOpen) return null;

        const Content = WINDOW_COMPONENTS[id];

        return (
          <DesktopWindow key={id} id={id}>
            <Content />
          </DesktopWindow>
        );
      })}
    </div>
  );
}
