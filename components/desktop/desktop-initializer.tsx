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

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const updateDeveloperMode = () => {
      const desktop = useDesktopStore.getState();

      if (openWithDeveloperMode || mediaQuery.matches) {
        desktop.enterDeveloperMode();
      } else {
        desktop.exitDeveloperMode();
      }
    };

    updateDeveloperMode();

    mediaQuery.addEventListener("change", updateDeveloperMode);

    return () => {
      mediaQuery.removeEventListener("change", updateDeveloperMode);
    };
  }, [hasHydrated, openWithDeveloperMode]);

  return null;
}
