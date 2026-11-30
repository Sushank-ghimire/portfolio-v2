"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useDesktopStore } from "@/store/desktop-store";
import {
  APP_IDS,
  commonPrefix,
  createCommandLookup,
  getCompletableCommands,
} from "@/lib/terminal/utils";
import { COMMANDS } from "@/lib/terminal/commands";
import { TerminalContext, TerminalEntry } from "@/lib/terminal/types";

const LOOKUP = createCommandLookup(COMMANDS);
const COMPLETABLE = getCompletableCommands(COMMANDS);

export function useTerminal() {
  const openWindow = useDesktopStore((state) => state.openWindow);
  const closeWindow = useDesktopStore((state) => state.closeWindow);
  const exitDeveloperMode = useDesktopStore((state) => state.exitDeveloperMode);

  const nextId = useRef(1);
  const executeRef = useRef<(raw: string) => void>(() => {});
  const runCommand = useCallback(
    (command: string) => executeRef.current(command),
    [],
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { id: 0, command: "", welcome: true },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  const clear = useCallback(() => setEntries([]), []);

  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim();
      if (!command) return;

      const nextHistory = [...history, command];
      setHistory(nextHistory);
      setHistoryIndex(-1);

      const [rawName, ...args] = command.split(/\s+/);
      const name = LOOKUP[rawName.toLowerCase()];
      const context: TerminalContext = {
        args,
        argument: args.join(" "),
        history: nextHistory,
        run: runCommand,
        clear,
        openWindow,
        closeWindow,
        exitDeveloperMode,
      };

      let result;
      if (name) {
        result = COMMANDS[name].run(context);
      } else {
        const suggestions = COMPLETABLE.filter((candidate) =>
          candidate.startsWith(rawName.toLowerCase().slice(0, 2)),
        );
        result = {
          error: true,
          output: (
            <>
              <p>{rawName}: command not found</p>
              <p>
                {suggestions.length > 0 && (
                  <>Did you mean {suggestions.slice(0, 3).join(", ")}? </>
                )}
                Type{" "}
                <button
                  type="button"
                  className="rounded px-1 text-(--terminal-prompt,var(--accent)) hover:bg-accent-soft"
                  onClick={() => execute("help")}
                >
                  help
                </button>{" "}
                for available commands.
              </p>
            </>
          ),
        };
      }

      if (!result) return;
      setEntries((previous) => [
        ...previous,
        {
          id: nextId.current++,
          command,
          output: result.output,
          isError: result.error,
        },
      ]);
    },
    [history, clear, openWindow, closeWindow, exitDeveloperMode],
  );

  executeRef.current = execute;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    execute(input);
    setInput("");
  };

  const complete = () => {
    const parts = input.split(/\s+/);
    if (parts.length === 1) {
      const matches = COMPLETABLE.filter((command) =>
        command.startsWith(parts[0].toLowerCase()),
      );
      if (!matches.length) return;
      setInput(matches.length === 1 ? `${matches[0]} ` : commonPrefix(matches));
      return;
    }

    const command = LOOKUP[parts[0].toLowerCase()];
    if (parts.length === 2 && (command === "open" || command === "close")) {
      const matches = APP_IDS.filter((id) =>
        id.startsWith(parts[1].toLowerCase()),
      );
      if (!matches.length) return;
      setInput(
        `${parts[0]} ${matches.length === 1 ? matches[0] : commonPrefix(matches)}`,
      );
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      event.preventDefault();
      complete();
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const index =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index]);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === -1) return;
      const index = historyIndex + 1;
      if (index >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(index);
        setInput(history[index]);
      }
      return;
    }
    if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      clear();
      return;
    }
    if (event.ctrlKey && event.key.toLowerCase() === "c") {
      if (
        inputRef.current &&
        inputRef.current.selectionStart !== inputRef.current.selectionEnd
      )
        return;
      event.preventDefault();
      setEntries((previous) => [
        ...previous,
        { id: nextId.current++, command: `${input}^C` },
      ]);
      setInput("");
      setHistoryIndex(-1);
    }
  };

  return {
    input,
    setInput,
    entries,
    inputRef,
    bodyRef,
    execute,
    handleSubmit,
    handleKeyDown,
  };
}
