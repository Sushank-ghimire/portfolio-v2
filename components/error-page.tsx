import type { ReactNode } from "react";

interface ErrorPageProps {
  code: string;
  title: string;
  description: string;
  detail?: string;
  children: ReactNode;
}

export const errorPrimaryButton =
  "inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const errorSecondaryButton =
  "inline-flex items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

export function ErrorPage({
  code,
  title,
  description,
  detail,
  children,
}: ErrorPageProps) {
  return (
    <main
      id="main-content"
      className="flex min-h-[80vh] items-center justify-center px-6 py-24"
    >
      <div className="w-full max-w-lg text-center">
        <p
          aria-hidden="true"
          className="select-none bg-linear-to-b from-accent to-accent/20 bg-clip-text text-8xl font-bold tracking-tighter text-transparent sm:text-9xl"
        >
          {code}
        </p>

        <h1 className="mt-6 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>

        <p className="mt-4 text-pretty leading-7 text-muted">{description}</p>

        {detail && (
          <p className="mt-6 inline-block max-w-full break-all rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-dark">
            {detail}
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {children}
        </div>
      </div>
    </main>
  );
}
