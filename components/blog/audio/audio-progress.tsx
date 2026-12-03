export function AudioProgress({ percent }: { percent: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-0.5 bg-blog-divider"
    >
      <div
        className="h-full bg-accent transition-[width] duration-300"
        style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
      />
    </div>
  );
}
