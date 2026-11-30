"use client";

import { TerminalHeader } from "./components/terminal-header";
import { TerminalEntryView } from "./components/terminal-entry";
import { TerminalPrompt } from "./components/terminal-prompt";
import { useTerminal } from "@/hooks/terminal/use-terminal";

export function TerminalWindow() {
  const terminal = useTerminal();

  return (
    <div
      className="flex h-full min-h-0 flex-col bg-(--terminal-inset,var(--background)) font-mono text-xs text-(--terminal-output,var(--foreground))"
      onClick={() => {
        if (!window.getSelection()?.toString())
          terminal.inputRef.current?.focus();
      }}
    >
      <TerminalHeader />
      <div
        ref={terminal.bodyRef}
        className="window-scroll min-h-0 flex-1 overflow-y-auto p-4 leading-6"
      >
        {terminal.entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            <TerminalEntryView entry={entry} run={terminal.execute} />
          </div>
        ))}
        <TerminalPrompt
          input={terminal.input}
          setInput={terminal.setInput}
          inputRef={terminal.inputRef}
          onSubmit={terminal.handleSubmit}
          onKeyDown={terminal.handleKeyDown}
        />
      </div>
    </div>
  );
}
