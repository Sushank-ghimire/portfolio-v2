import { Pause, Play, Square } from "lucide-react";

type AudioControlsProps = {
  playing: boolean;
  rate: number;
  current: number;
  total: number;
  onToggle: () => void;
  onRateChange: () => void;
  onStop: () => void;
};

export function AudioControls({
  playing,
  rate,
  current,
  total,
  onToggle,
  onRateChange,
  onStop,
}: AudioControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? "Pause" : "Resume"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-slate-950 outline-none transition hover:bg-accent-strong focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>

      <div
        className="min-w-0 flex-1 px-1 text-xs text-blog-meta"
        aria-live="polite"
      >
        {playing ? "Reading aloud" : "Paused"}
        <span className="ml-2 tabular-nums">
          {current}/{total}
        </span>
      </div>

      <button
        type="button"
        onClick={onRateChange}
        aria-label={`Speed ${rate}x, change speed`}
        className="h-9 min-w-11 shrink-0 rounded-lg px-2 text-xs font-medium tabular-nums text-blog-meta outline-none transition hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        {rate}×
      </button>

      <button
        type="button"
        onClick={onStop}
        aria-label="Stop"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-blog-meta outline-none transition hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        <Square className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
