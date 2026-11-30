"use client";

import { Volume2, VolumeX } from "lucide-react";
import { Switch } from "@animate-ui/react/primitives/base-ui";
import { Slider } from "@animate-ui/react/primitives/base-ui/slider";
import { useDesktopSounds } from "@/components/desktop/audio/desktop-audio-provider";

export function SoundSettings() {
  const { soundEnabled, soundVolume, setSoundEnabled, setSoundVolume } =
    useDesktopSounds();

  const safeVolume = Number.isFinite(soundVolume)
    ? Math.min(1, Math.max(0, soundVolume))
    : 0.35;

  const percentage = Math.round(safeVolume * 100);
  return (
    <section aria-labelledby="settings-sound" className="space-y-4">
      <h3
        id="settings-sound"
        className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted"
      >
        <Volume2 className="h-3.5 w-3.5 text-accent" />
        Sound preferences
      </h3>

      <div className="rounded-xl border border-border bg-background divide-y divide-border">
        {/* Sound toggle */}
        <div className="flex items-center gap-3 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground">
              Interface sounds
            </p>
            <p className="mt-0.5 text-xs text-muted">
              Play sounds for desktop interactions
            </p>
          </div>

          <Switch.Root
            checked={soundEnabled}
            onCheckedChange={setSoundEnabled}
            aria-label="Enable interface sounds"
            className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-border outline-none transition-colors data-checked:bg-accent focus-visible:ring-2 focus-visible:ring-accent/60 data-disabled:cursor-not-allowed data-disabled:opacity-50"
          >
            <Switch.Thumb className="pointer-events-none block size-4 rounded-full bg-background shadow-sm transition-transform data-checked:translate-x-4 data-unchecked:translate-x-0" />
          </Switch.Root>
        </div>

        {/* Volume slider */}
        <div
          className={`space-y-4 p-4 transition-opacity ${
            soundEnabled ? "" : "pointer-events-none opacity-40"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Volume</p>
              <p className="mt-0.5 text-xs text-muted">
                Adjust interface sound levels
              </p>
            </div>

            <span className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs tabular-nums text-foreground">
              {percentage}%
            </span>
          </div>

          <div className="flex items-center gap-3">
            <VolumeX className="h-4 w-4 shrink-0 text-muted" />

            <Slider.Root
              value={[percentage]}
              onValueChange={(values: number[]) => {
                const nextValue = values?.[0];
                if (
                  typeof nextValue !== "number" ||
                  !Number.isFinite(nextValue)
                ) {
                  return;
                }
                setSoundVolume(nextValue / 100);
              }}
              min={0}
              max={100}
              step={1}
              disabled={!soundEnabled}
              className="relative flex w-full touch-none items-center select-none"
            >
              <Slider.Control className="relative flex h-5 w-full items-center">
                <Slider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-border">
                  <Slider.Indicator className="absolute h-full rounded-full bg-accent" />
                </Slider.Track>

                <Slider.Thumb
                  aria-label="Sound volume"
                  className="size-3.5 rounded-full border-2 border-background bg-accent shadow-sm outline-none ring-accent/30 focus-visible:ring-4"
                />
              </Slider.Control>
            </Slider.Root>

            <Volume2 className="h-4 w-4 shrink-0 text-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}
