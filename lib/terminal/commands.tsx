import { WINDOW_CONFIG } from "@/components/desktop/config/window-config";
import { experience, projects } from "@/constants/portfolio";
import { TerminalCommand } from "./types";
import {
  Cmd,
  Dim,
  ExtLink,
  Tag,
} from "@/components/desktop/windows/terminal/components/terminal-primitives";
import { APP_IDS, EMAIL, findProject, GITHUB, pad } from "./utils";
import { useDesktopStore } from "@/store/desktop-store";

export const COMMANDS: Record<string, TerminalCommand> = {
  help: {
    description: "Show available commands",
    aliases: ["?"],
    run: ({ run }) => ({
      output: (
        <div className="space-y-3">
          <div className="grid grid-cols-[6.5rem_1fr] gap-y-1">
            {Object.entries(COMMANDS)
              .filter(([, command]) => !command.hidden)
              .map(([name, command]) => (
                <div key={name} className="contents">
                  <span>
                    <Cmd run={run} command={name} />
                  </span>
                  <span className="text-muted">{command.description}</span>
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
        const query = args.join(" ");
        const project = findProject(query);

        if (!project) {
          return {
            error: true,
            output: (
              <>
                <p>projects: no project matches “{query}”</p>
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
                  {project.technologies.map((technology) => (
                    <Tag key={technology}>{technology}</Tag>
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
              {projects.map((project, index) => (
                <li key={project.title} className="flex gap-3">
                  <span className="shrink-0 text-muted-foreground">
                    {pad(index + 1)}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p>
                      <Cmd
                        run={run}
                        command={`projects ${index + 1}`}
                        label={project.title}
                      />
                    </p>
                    {project.technologies && (
                      <p className="text-[11px] text-muted-foreground">
                        {project.technologies.join(" · ")}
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
      projects.forEach((project) =>
        project.technologies?.forEach((technology) => {
          counts.set(technology, (counts.get(technology) ?? 0) + 1);
        }),
      );
      const sorted = [...counts.entries()].sort(
        (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
      );

      return {
        output: (
          <div className="flex flex-wrap gap-1.5">
            {sorted.map(([technology]) => (
              <Tag key={technology}>{technology}</Tag>
            ))}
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

  blog: {
    description: "Get the published blog.",
    usage: "blog [number | name]",

    run: ({ args, run }) => {
      const blogs = useDesktopStore.getState().blogs;

      if (args.length) {
        const query = args.join(" ").toLowerCase();

        const blog = blogs.find(
          (post, index) =>
            String(index + 1) === query ||
            post.title.toLowerCase().includes(query) ||
            post.slug.toLowerCase() === query,
        );

        if (!blog) {
          return {
            error: true,
            output: <p>No blog found matching "{query}".</p>,
          };
        }

        return {
          output: (
            <div className="space-y-2">
              <p className="font-semibold text-foreground">{blog.title}</p>

              <p className="text-muted">{blog.description}</p>

              <p className="text-muted">
                {blog.date} · {blog.readingTime} ·{" "}
                <ExtLink href={`/blog/${blog.slug}`}>read full blog</ExtLink>
              </p>

              <div className="flex flex-wrap gap-1.5">
                {blog.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          ),
        };
      }

      return {
        output: (
          <div className="space-y-3">
            <ul className="space-y-3">
              {blogs.map((blog, index) => (
                <li key={blog.slug} className="flex gap-3">
                  <span className="shrink-0 text-muted-foreground">
                    {pad(index + 1)}
                  </span>

                  <div className="min-w-0 space-y-1">
                    <p>
                      <Cmd
                        run={run}
                        command={`blog ${index + 1}`}
                        label={blog.title}
                      />
                    </p>

                    <p className="text-[11px] text-muted-foreground">
                      {blog.tags.join(" · ")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Dim>Type “blog &lt;number&gt;” for details, or click a title.</Dim>
          </div>
        ),
      };
    },
  },

  open: {
    description: "Open an app window",
    usage: "open <app>",
    run: ({ args, openWindow, run }) => {
      const id = args[0]?.toLowerCase() as (typeof APP_IDS)[number] | undefined;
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
      const id = args[0]?.toLowerCase() as (typeof APP_IDS)[number] | undefined;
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
          {history.map((command, index) => (
            <li key={`${index}-${command}`} className="flex gap-3">
              <span className="w-6 shrink-0 text-right text-muted-foreground">
                {index + 1}
              </span>
              <span>{command}</span>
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
