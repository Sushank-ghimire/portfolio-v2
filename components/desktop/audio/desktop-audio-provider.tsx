"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

import { DESKTOP_SOUNDS, type DesktopSound } from "./sound-config";
import { useSettingsStore } from "@/store/settings-store";
import { useShallow } from "zustand/shallow";

type AudioContextValue = {
  playSound: (sound: DesktopSound) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  soundVolume: number;
  setSoundVolume: (volume: number) => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

export function DesktopAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<Partial<Record<DesktopSound, HTMLAudioElement>>>({});

  const { soundEnabled, soundVolume, setSoundEnabled, setSoundVolume } =
    useSettingsStore(
      useShallow((s) => ({
        soundEnabled: s.soundEnabled,
        soundVolume: s.soundVolume,
        setSoundEnabled: s.setSoundEnabled,
        setSoundVolume: s.setSoundVolume,
      })),
    );

  const playSound = useCallback(
    (sound: DesktopSound) => {
      if (!soundEnabled) return;
      const src = DESKTOP_SOUNDS[sound];
      if (!src) {
        console.warn(`Sound source not found: ${sound}`);
        return;
      }
      let audio = audioRef.current[sound];

      if (!audio) {
        audio = new Audio(src);
        audio.preload = "auto";
        audioRef.current[sound] = audio;
      }

      audio.volume = Math.min(1, Math.max(0, soundVolume));
      audio.pause();
      audio.currentTime = 0;

      audio.play().catch((error) => {
        console.warn("Audio playback failed:", error);
      });
    },
    [soundEnabled, soundVolume],
  );

  const value = useMemo(
    () => ({
      playSound,
      soundEnabled,
      setSoundEnabled,
      soundVolume,
      setSoundVolume,
    }),
    [playSound, soundEnabled, setSoundEnabled, soundVolume, setSoundVolume],
  );

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export function useDesktopSounds() {
  const context = useContext(AudioContext);

  if (!context) {
    throw new Error(
      "useDesktopSounds must be used inside DesktopAudioProvider",
    );
  }

  return context;
}
