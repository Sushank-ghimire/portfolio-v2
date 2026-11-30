import { PROMPT } from "@/lib/terminal/utils";
import type { FormEvent, KeyboardEvent, RefObject } from "react";

export function TerminalPrompt({
  input,
  setInput,
  inputRef,
  onSubmit,
  onKeyDown,
}: {
  input: string;
  setInput: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <span className="shrink-0 text-(--terminal-prompt,var(--accent))">
        {PROMPT}
      </span>
      <input
        ref={inputRef}
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={onKeyDown}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        autoFocus
        aria-label="Terminal input"
        className="min-w-0 flex-1 bg-transparent text-foreground caret-accent outline-none"
      />
    </form>
  );
}
