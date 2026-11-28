"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { useDesktopStore } from "@/store/desktop-store";
import { WINDOW_CONFIG } from "../config/window-config";
import type { WindowId } from "../config/desktop-types";
import { experience, projects } from "@/constants/portfolio";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Entry = {
  id: number;
  command: string;
  output?: ReactNode;
  isError?: boolean;
  welcome?: boolean;
};

type Result = { output: ReactNode; error?: boolean } | void;

type Ctx = {
  args: string[];
  argument: string;
  history: string[];
  /** Run another command, as if the user typed it. */
  run: (command: string) => void;
  clear: () => void;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  exitDeveloperMode: () => void;
};

type Command = {
  description: string;
  usage?: string;
  aliases?: string[];
  hidden?: boolean;
  run: (ctx: Ctx) => Result;
};

const APP_IDS = Object.keys(WINDOW_CONFIG) as WindowId[];
const PROMPT = "sushank@portfolio:~$";
const EMAIL = "contact@ghimiresushank.com.np";
const GITHUB = "https://github.com/Sushank-ghimire";

/* ------------------------------------------------------------------ */
/* Small output building blocks                                        */
/* ------------------------------------------------------------------ */

function Dim({ children }: { children: ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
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

/** A command name the visitor can click instead of typing. */
function Cmd({
  run,
  command,
  label,
}: {
  run: Ctx["run"];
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

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] text-muted">
      {children}
    </span>
  );
}

const findProject = (query: string) => {
  const n = Number(query);
  if (Number.isInteger(n) && n >= 1 && n <= projects.length)
    return projects[n - 1];
  const q = query.toLowerCase();
  return projects.find((p) => p.title.toLowerCase().includes(q));
};

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Commands: add a new command by adding one entry here                */
/* ------------------------------------------------------------------ */

const COMMANDS: Record<string, Command> = {
  help: {
    description: "Show available commands",
    aliases: ["?"],
    run: ({ run }) => ({
      output: (
        <div className="space-y-3">
          <div className="grid grid-cols-[6.5rem_1fr] gap-y-1">
            {Object.entries(COMMANDS)
              .filter(([, c]) => !c.hidden)
              .map(([name, c]) => (
                <div key={name} className="contents">
                  <span>
                    <Cmd run={run} command={name} />
                  </span>
                  <span className="text-muted">{c.description}</span>
                </div>
              ))}
          </div>
          <Dim>
            Tip: Tab autocompletes · ↑ ↓ browse history · Ctrl+L clears · click
            any command
          </Dim>
        </div>
      ),
    }),
  },

  about: {
    description: "About Sushank",
    run: ({ run }) => ({
      output: (
        <div className="space-y-1">
          <p className="font-semibold text-foreground">Sushank Ghimire</p>
          <p>Full-stack Developer</p>
          <p className="text-muted">Building useful products with code.</p>
          <p className="pt-1">
            <Dim>→ </Dim>
            <Cmd run={run} command="open about" />
          </p>
        </div>
      ),
    }),
  },

  projects: {
    description: "List projects, or show one in detail",
    usage: "projects [number | name]",
    run: ({ args, run }) => {
      if (args.length) {
        const project = findProject(args.join(" "));
        if (!project) {
          return {
            error: true,
            output: (
              <>
                <p>projects: no project matches “{args.join(" ")}”</p>
                <p>
                  Run <Cmd run={run} command="projects" /> to see the list.
                </p>
              </>
            ),
          };
        }
        return {
          output: (
            <div className="space-y-2">
              <p className="font-semibold text-foreground">{project.title}</p>
              <p className="max-w-prose text-muted">{project.description}</p>
              {project.technologies && (
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}
              <ExtLink href={project.href}>
                {project.href.replace(/^https?:\/\//, "")}
              </ExtLink>
            </div>
          ),
        };
      }

      return {
        output: (
          <div className="space-y-3">
            <ul className="space-y-3">
              {projects.map((p, i) => (
                <li key={p.title} className="flex gap-3">
                  <span className="shrink-0 text-muted-foreground">
                    {pad(i + 1)}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p>
                      <Cmd
                        run={run}
                        command={`projects ${i + 1}`}
                        label={p.title}
                      />
                    </p>
                    {p.technologies && (
                      <p className="text-[11px] text-muted-foreground">
                        {p.technologies.join(" · ")}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <Dim>
              Type “projects &lt;number&gt;” for details, or click a title.
            </Dim>
          </div>
        ),
      };
    },
  },

  experience: {
    description: "Work and education timeline",
    aliases: ["exp"],
    run: () => ({
      output: (
        <ul className="space-y-3">
          {experience.map((item) => {
            const current = /present/i.test(item.period);
            return (
              <li
                key={`${item.company}-${item.period}`}
                className="space-y-0.5"
              >
                <p>
                  <span className={current ? "text-accent" : "text-muted"}>
                    {item.period}
                  </span>
                  {current && (
                    <span className="ml-2 rounded-full border border-accent/20 bg-accent-soft px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-accent">
                      current
                    </span>
                  )}
                </p>
                <p className="font-semibold text-foreground">{item.role}</p>
                <p>
                  <ExtLink href={item.href}>{item.company}</ExtLink>
                </p>
              </li>
            );
          })}
        </ul>
      ),
    }),
  },

  skills: {
    description: "Technologies used across my projects",
    run: () => {
      const counts = new Map<string, number>();
      projects.forEach((p) =>
        p.technologies?.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)),
      );
      const sorted = [...counts.entries()].sort(
        (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
      );

      return {
        output: (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {sorted.map(([tech, n]) => (
                <Tag key={tech}>
                  {tech}
                  {n > 1 && <span className="ml-1 text-accent">×{n}</span>}
                </Tag>
              ))}
            </div>
            <Dim>Counted from the projects listed in this portfolio.</Dim>
          </div>
        ),
      };
    },
  },

  contact: {
    description: "Ways to reach me",
    run: ({ run }) => ({
      output: (
        <div className="space-y-1">
          <p>
            <Dim>email </Dim>
            <ExtLink href={`mailto:${EMAIL}`}>{EMAIL}</ExtLink>
          </p>
          <p>
            <Dim>github </Dim>
            <ExtLink href={GITHUB}>Sushank-ghimire</ExtLink>
          </p>
          <p className="pt-1">
            <Dim>Prefer to write here? → </Dim>
            <Cmd run={run} command="open contact" />
          </p>
        </div>
      ),
    }),
  },

  open: {
    description: "Open an app window",
    usage: "open <app>",
    run: ({ args, openWindow, run }) => {
      const id = args[0]?.toLowerCase() as WindowId | undefined;

      if (!id) {
        return {
          output: (
            <div className="space-y-1">
              <p>Usage: open &lt;app&gt;</p>
              <p className="flex flex-wrap gap-x-1">
                <Dim>Apps:</Dim>
                {APP_IDS.map((app) => (
                  <Cmd
                    key={app}
                    run={run}
                    command={`open ${app}`}
                    label={app}
                  />
                ))}
              </p>
            </div>
          ),
        };
      }

      if (!APP_IDS.includes(id)) {
        return {
          error: true,
          output: (
            <>
              <p>open: unknown app “{args[0]}”</p>
              <p>Available: {APP_IDS.join(", ")}</p>
            </>
          ),
        };
      }

      openWindow(id);
      return {
        output: (
          <p className="text-accent">✓ Opened {WINDOW_CONFIG[id].title}</p>
        ),
      };
    },
  },

  close: {
    description: "Close an app window",
    usage: "close <app>",
    run: ({ args, closeWindow }) => {
      const id = args[0]?.toLowerCase() as WindowId | undefined;

      if (!id || !APP_IDS.includes(id)) {
        return {
          error: true,
          output: <p>Usage: close &lt;app&gt; (apps: {APP_IDS.join(", ")})</p>,
        };
      }

      closeWindow(id);
      return {
        output: (
          <p className="text-accent">✓ Closed {WINDOW_CONFIG[id].title}</p>
        ),
      };
    },
  },

  ls: {
    description: "List available files",
    run: () => ({
      output: <p>about/ projects/ experience/ contact/ README.md</p>,
    }),
  },

  whoami: {
    description: "Display current user",
    run: () => ({ output: <p>sushank</p> }),
  },

  pwd: {
    description: "Print working directory",
    run: () => ({ output: <p>/home/sushank/portfolio</p> }),
  },

  date: {
    description: "Display current date",
    run: () => ({ output: <p>{new Date().toString()}</p> }),
  },

  echo: {
    description: "Print a message",
    usage: "echo <text>",
    run: ({ argument }) => ({ output: <p>{argument || "\u00A0"}</p> }),
  },

  history: {
    description: "Show command history",
    run: ({ history }) => ({
      output: history.length ? (
        <ol className="space-y-0.5">
          {history.map((h, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-6 shrink-0 text-right text-muted-foreground">
                {i + 1}
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ol>
      ) : (
        <Dim>No history yet.</Dim>
      ),
    }),
  },

  neofetch: {
    description: "Display system information",
    run: () => ({
      output: (
        <pre className="overflow-x-auto leading-5 text-(--terminal-output,inherit)">
          {[
            "       .--.          sushank@portfolio",
            "      |o_o |         ------------------",
            "      |:_/ |         OS: Portfolio OS",
            "     //   \\ \\        Host: Sushank.dev",
            "    (|     | )       User: sushank",
            "   /'\\_   _/`\\       Role: Full-stack Developer",
            "   \\___)=(___/       Shell: portfolio-shell",
          ].join("\n")}
        </pre>
      ),
    }),
  },

  clear: {
    description: "Clear the terminal",
    aliases: ["cls"],
    run: ({ clear }) => {
      clear();
    },
  },

  exit: {
    description: "Close this terminal window",
    aliases: ["quit"],
    run: ({ closeWindow }) => {
      closeWindow("terminal");
    },
  },

  logout: {
    description: "Leave developer mode",
    run: ({ exitDeveloperMode }) => {
      exitDeveloperMode();
    },
  },

  sudo: {
    description: "Run privileged command",
    hidden: true,
    run: () => ({
      error: true,
      output: (
        <>
          <p>sudo: permission denied</p>
          <p>This is a simulated terminal. Elevated commands are disabled.</p>
        </>
      ),
    }),
  },
};

/* name or alias → canonical command name */
const LOOKUP: Record<string, string> = {};
Object.entries(COMMANDS).forEach(([name, c]) => {
  LOOKUP[name] = name;
  c.aliases?.forEach((a) => (LOOKUP[a] = name));
});

const COMPLETABLE = Object.keys(COMMANDS).filter((n) => !COMMANDS[n].hidden);

const commonPrefix = (words: string[]) =>
  words.reduce((prefix, word) => {
    let i = 0;
    while (i < prefix.length && prefix[i] === word[i]) i++;
    return prefix.slice(0, i);
  });

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function TerminalWindow() {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const closeWindow = useDesktopStore((s) => s.closeWindow);
  const exitDeveloperMode = useDesktopStore((s) => s.exitDeveloperMode);

  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([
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

  const clear = () => setEntries([]);

  const execute = (raw: string) => {
    const command = raw.trim();
    if (!command) return;

    const nextHistory = [...history, command];
    setHistory(nextHistory);
    setHistoryIndex(-1);

    const [rawName, ...args] = command.split(/\s+/);
    const name = LOOKUP[rawName.toLowerCase()];

    const ctx: Ctx = {
      args,
      argument: args.join(" "),
      history: nextHistory,
      run: execute,
      clear,
      openWindow,
      closeWindow,
      exitDeveloperMode,
    };

    let result: Result;

    if (name) {
      result = COMMANDS[name].run(ctx);
    } else {
      const suggestions = COMPLETABLE.filter((c) =>
        c.startsWith(rawName.toLowerCase().slice(0, 2)),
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
              Type <Cmd run={execute} command="help" /> for available commands.
            </p>
          </>
        ),
      };
    }

    // clear, exit and logout return nothing: no entry to print
    if (!result) return;

    setEntries((prev) => [
      ...prev,
      {
        id: nextId.current++,
        command,
        output: result.output,
        isError: result.error,
      },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    execute(input);
    setInput("");
  };

  const complete = () => {
    const parts = input.split(/\s+/);

    // complete the command name
    if (parts.length === 1) {
      const matches = COMPLETABLE.filter((c) =>
        c.startsWith(parts[0].toLowerCase()),
      );
      if (!matches.length) return;
      setInput(matches.length === 1 ? `${matches[0]} ` : commonPrefix(matches));
      return;
    }

    // complete the app name for open / close
    const cmd = LOOKUP[parts[0].toLowerCase()];
    if (parts.length === 2 && (cmd === "open" || cmd === "close")) {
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
      // keep normal copy when text is selected
      if (
        inputRef.current &&
        inputRef.current.selectionStart !== inputRef.current.selectionEnd
      )
        return;
      event.preventDefault();
      setEntries((prev) => [
        ...prev,
        { id: nextId.current++, command: `${input}^C` },
      ]);
      setInput("");
      setHistoryIndex(-1);
    }
  };

  return (
    <div
      className="flex h-full min-h-0 flex-col `bg-(--terminal-inset,var(--background)) font-mono text-xs text-(--terminal-output,var(--foreground))"
      onClick={() => {
        // don't steal focus while the visitor is selecting text
        if (!window.getSelection()?.toString()) inputRef.current?.focus();
      }}
    >
      {/* Status strip (the window title bar already has the real controls) */}
      <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2 text-[10px] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span>sushank@portfolio: ~</span>
        <span className="ml-auto hidden sm:inline">
          Tab complete · ↑↓ history · Ctrl+L clear
        </span>
        <span className="ml-auto sm:hidden">bash</span>
      </div>

      <div
        ref={bodyRef}
        className="window-scroll min-h-0 flex-1 overflow-y-auto p-4 leading-6"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            {entry.welcome ? (
              <div className="space-y-2">
                <p className="text-foreground">
                  Sushank Portfolio Shell [Version 1.0.0]
                </p>
                <Dim>(c) 2026 Sushank Ghimire. All rights reserved.</Dim>
                <p className="pt-1">
                  Type <Cmd run={execute} command="help" /> to see available
                  commands, or try:
                </p>
                <p className="flex flex-wrap gap-x-1">
                  {["projects", "experience", "skills", "contact"].map((c) => (
                    <Cmd key={c} run={execute} command={c} />
                  ))}
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-x-2">
                  <span className="shrink-0 text-(--terminal-prompt,var(--accent))">
                    {PROMPT}
                  </span>
                  <span className="break-all text-foreground">
                    {entry.command}
                  </span>
                </div>

                {entry.output && (
                  <div
                    className={`mt-1 wrap-break-words ${
                      entry.isError ? "text-(--terminal-error,#f87171)" : ""
                    }`}
                  >
                    {entry.output}
                  </div>
                )}
              </>
            )}
          </div>
        ))}

        {/* Active prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className="shrink-0 text-(--terminal-prompt,var(--accent))">
            {PROMPT}
          </span>

          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            autoFocus
            aria-label="Terminal input"
            className="min-w-0 flex-1 bg-transparent text-foreground caret-accent outline-none"
          />
        </form>
      </div>
    </div>
  );
}
