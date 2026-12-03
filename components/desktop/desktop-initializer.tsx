"use client";

import { useEffect } from "react";

import { useDesktopStore } from "@/store/desktop-store";
import { useSettingsStore } from "@/store/settings-store";

export function DesktopInitializer() {
  const hasHydrated = useSettingsStore((state) => state.hasHydrated);

  const openWithDeveloperMode = useSettingsStore(
    (state) => state.openWithDeveloperMode,
  );

  useEffect(() => {
    if (!hasHydrated) return;

    const desktop = useDesktopStore.getState();

    if (openWithDeveloperMode) {
      desktop.enterDeveloperMode();
    } else {
      desktop.exitDeveloperMode();
    }
  }, [hasHydrated, openWithDeveloperMode]);

  return null;
}
