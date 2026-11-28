import Image from "next/image";

export function DesktopBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Minor grid */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)]
          bg-size-[48px_48px]
        "
      />

      {/* Major grid: every 4th line, gives the desktop a sense of scale */}
      <div className="desktop-grid-major absolute inset-0 bg-size-[192px_192px]" />

      {/* Ambient glows */}
      <div className="desktop-glow-a absolute -left-40 -top-40 h-150 w-150 rounded-full bg-accent/6 blur-[140px]" />
      <div className="desktop-glow-b absolute -bottom-60 -right-40 h-150 w-150 rounded-full bg-blue-500/4 blur-[140px]" />

      {/* Soft top light */}
      <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-accent/3 to-transparent" />

      {/* Centered profile card */}
      <div className="absolute inset-x-0 top-0 bottom-12 flex items-center justify-center px-6 pt-8 pb-28">
        <figure className="desktop-portrait relative aspect-3/4 h-full max-h-144 max-w-full">
          {/* Soft glow behind the card */}
          <div className="absolute -inset-6 rounded-4xl bg-accent/10 blur-3xl" />

          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-accent/20 bg-surface shadow-2xl shadow-black/40">
            <Image
              src="/profile.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 80vw, 30rem"
              className="desktop-portrait-img object-cover object-top"
            />

            {/* Teal duotone tint */}
            <div className="absolute inset-0 bg-accent/30 mix-blend-color" />

            {/* Faint scanlines on the photo */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(94,234,212,0.05)_0,rgba(94,234,212,0.05)_1px,transparent_1px,transparent_3px)]" />

            {/* Caption fade */}
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-background via-background/70 to-transparent" />

            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
              <div className="min-w-0">
                <p className="truncate text-lg font-semibold tracking-tight text-foreground">
                  Sushank Ghimire
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-accent">
                  Full-stack Developer
                </p>
              </div>
            </figcaption>
          </div>

          {/* HUD corner brackets */}
          <span className="absolute -left-2 -top-2 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-accent/70" />
          <span className="absolute -right-2 -top-2 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-accent/70" />
          <span className="absolute -bottom-2 -left-2 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-accent/70" />
          <span className="absolute -bottom-2 -right-2 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-accent/70" />
        </figure>
      </div>

      {/* Developer-only: faint scanlines */}
      <div className="desktop-scanlines absolute inset-0" />

      {/* Scan beams: one sweeps top to bottom, one left to right */}
      <div className="scan-beam-v absolute inset-x-0 top-0" />
      <div className="scan-beam-h absolute inset-y-0 left-0" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--background)_100%)]" />
    </div>
  );
}
