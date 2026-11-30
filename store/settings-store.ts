import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface SettingsState {
  soundEnabled: boolean;
  soundVolume: number;
  openWithDeveloperMode: boolean;

  setSoundEnabled: (enabled: boolean) => void;
  setSoundVolume: (volume: number) => void;
  setOpenWithDeveloperMode: (enabled: boolean) => void;

  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

function normalizeVolume(value: unknown, fallback = 0.35): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }

  return Math.min(1, Math.max(0, value));
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: true,
      soundVolume: 0.35,
      openWithDeveloperMode: false,

      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),

      setSoundVolume: (volume) => set({ soundVolume: normalizeVolume(volume) }),

      setOpenWithDeveloperMode: (enabled) =>
        set({ openWithDeveloperMode: enabled }),

      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "desktop-settings",
      storage: createJSONStorage(() => localStorage),
      version: 2,

      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<SettingsState> | undefined;

        return {
          ...currentState,
          ...persisted,
          soundEnabled:
            typeof persisted?.soundEnabled === "boolean"
              ? persisted.soundEnabled
              : currentState.soundEnabled,

          soundVolume: normalizeVolume(
            persisted?.soundVolume,
            currentState.soundVolume,
          ),

          openWithDeveloperMode:
            typeof persisted?.openWithDeveloperMode === "boolean"
              ? persisted.openWithDeveloperMode
              : currentState.openWithDeveloperMode,
        };
      },

      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error("Settings hydration failed:", error);
        }
        state?.setHasHydrated(true);
      },
    },
  ),
);
