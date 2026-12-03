type AudioStatusProps = {
  status: "playing" | "paused";
  current: number;
  total: number;
};

export function AudioStatus({ status, current, total }: AudioStatusProps) {
  return (
    <div
      className="min-w-0 flex-1 px-1 text-xs text-blog-meta"
      aria-live="polite"
    >
      {status === "playing" ? "Reading aloud" : "Paused"}

      <span className="ml-2 tabular-nums">
        {current}/{total}
      </span>
    </div>
  );
}
