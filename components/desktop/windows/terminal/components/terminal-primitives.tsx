import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { TerminalContext } from "@/lib/terminal/types";

export function Dim({ children }: { children: ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

export function ExtLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-accent underline decoration-accent/30 underline-offset-4 outline-none transition hover:decoration-accent focus-visible:ring-2 focus-visible:ring-accent/60"
    >
      {children}
      <ArrowUpRight className="h-3 w-3" />
    </a>
  );
}

export function Cmd({
  run,
  command,
  label,
}: {
  run: TerminalContext["run"];
  command: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        run(command);
      }}
      className="rounded px-1 text-(--terminal-prompt,var(--accent)) outline-none transition hover:bg-accent-soft focus-visible:ring-2 focus-visible:ring-accent/60"
    >
      {label ?? command}
    </button>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] text-muted">
      {children}
    </span>
  );
}
