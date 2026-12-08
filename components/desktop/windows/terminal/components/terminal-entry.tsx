import { TerminalEntry as Entry } from "@/lib/terminal/types";
import { Cmd, Dim } from "./terminal-primitives";
import { PROMPT } from "@/lib/terminal/utils";

export function TerminalEntryView({
  entry,
  run,
}: {
  entry: Entry;
  run: (command: string) => void;
}) {
  if (entry.welcome) {
    return (
      <div className="space-y-2">
        <p className="text-foreground">
          Sushank Portfolio Shell [Version 1.0.0]
        </p>
        <Dim>(c) 2026 Sushank Ghimire. All rights reserved.</Dim>
        <p className="pt-1">
          Type <Cmd run={run} command="help" /> to see available commands, or
          try:
        </p>
        <p className="flex flex-wrap gap-x-1">
          {["projects", "experience", "skills", "contact", "blog"].map(
            (command) => (
              <Cmd key={command} run={run} command={command} />
            ),
          )}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap gap-x-2">
        <span className="shrink-0 text-(--terminal-prompt,var(--accent))">
          {PROMPT}
        </span>
        <span className="break-all text-foreground">{entry.command}</span>
      </div>
      {entry.output && (
        <div
          className={`mt-1 wrap-break-words ${entry.isError ? "text-(--terminal-error,#f87171)" : ""}`}
        >
          {entry.output}
        </div>
      )}
    </>
  );
}
