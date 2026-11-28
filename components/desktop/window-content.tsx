import type { ReactNode } from "react";

interface WindowContentProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children?: ReactNode;
}

export function WindowContent({
  eyebrow,
  title,
  description,
  actions,
  children,
}: WindowContentProps) {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 p-5 sm:p-8">
      <header className="content-rise flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-3">
          <p className="window-eyebrow flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-accent">
            <span
              aria-hidden="true"
              className="h-px w-6 bg-linear-to-r from-accent to-transparent"
            />
            {eyebrow}
          </p>

          <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>

          <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted">
            {description}
          </p>
        </div>

        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </header>

      {children && (
        <div className="content-rise space-y-6 [animation-delay:90ms]">
          {children}
        </div>
      )}
    </div>
  );
}
