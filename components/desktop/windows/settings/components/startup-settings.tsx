"use client";

import { Code2, Monitor } from "lucide-react";
import { Switch } from "@animate-ui/react/primitives/base-ui/switch";

import { useSettingsStore } from "@/store/settings-store";

export function StartupSettings() {
  const openWithDeveloperMode = useSettingsStore(
    (state) => state.openWithDeveloperMode,
  );

  const setOpenWithDeveloperMode = useSettingsStore(
    (state) => state.setOpenWithDeveloperMode,
  );

  return (
    <section aria-labelledby="settings-startup" className="space-y-3">
      <h3
        id="settings-startup"
        className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted"
      >
        <Monitor className="h-3.5 w-3.5 text-accent" />
        Startup preferences
      </h3>

      <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
          {openWithDeveloperMode ? (
            <Code2 className="h-4 w-4" />
          ) : (
            <Monitor className="h-4 w-4" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">
            Open with Developer Mode
          </p>

          <p className="mt-0.5 text-xs text-muted">
            {openWithDeveloperMode
              ? "Start with the interactive developer desktop"
              : "Start with the standard portfolio"}
          </p>
        </div>

        <Switch.Root
          checked={openWithDeveloperMode}
          onCheckedChange={setOpenWithDeveloperMode}
          aria-label="Open with Developer Mode"
          className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-border outline-none transition-colors data-checked:bg-accent focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          <Switch.Thumb className="pointer-events-none block size-4 rounded-full bg-background shadow-sm transition-transform data-checked:translate-x-4 data-unchecked:translate-x-0" />
        </Switch.Root>
      </div>

      <p className="px-1 text-[11px] leading-relaxed text-muted">
        This preference takes effect the next time you open the portfolio. It
        doesn't change your current session.
      </p>
    </section>
  );
}
