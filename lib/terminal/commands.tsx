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

const SITE = "https://ghimiresushank.com.np";
const LINKEDIN = "https://www.linkedin.com/in/sushank-ghimire";
const GITHUB_URL = GITHUB;

const getBlogs = () => useDesktopStore.getState().blogs;

const getSkills = () => {
  const counts = new Map<string, number>();

  projects.forEach((project) =>
    project.technologies?.forEach((technology) => {
      counts.set(technology, (counts.get(technology) ?? 0) + 1);
    }),
  );

  return [...counts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
  );
};

const quotes = [
  "First, solve the problem. Then, write the code.",
  "Simplicity is the ultimate sophistication.",
  "Great things are done by a series of small things brought together.",
  "The secret of getting ahead is getting started.",
  "Make it work, make it right, make it fast.",
];

export const COMMANDS: Record<string, TerminalCommand> = {
  help: {
    description: "Show available commands",
    aliases: ["?"],
    run: ({ run }) => {
      const groups = [
        {
          title: "Portfolio",
          commands: [
            "welcome",
            "about",
            "projects",
            "experience",
            "skills",
            "education",
            "blog",
          ],
        },
        {
          title: "Discover",
          commands: [
            "explore",
            "find",
            "stack",
            "socials",
            "contact",
            "hire",
            "status",
            "resume",
          ],
        },
        {
          title: "Desktop",
          commands: ["open", "close", "ls"],
        },
        {
          title: "Terminal",
          commands: [
            "whoami",
            "pwd",
            "date",
            "echo",
            "history",
            "neofetch",
            "clear",
            "exit",
            "logout",
          ],
        },
        {
          title: "Extras",
          commands: [
            "guide",
            "version",
            "ping",
            "quote",
            "matrix",
            "coffee",
            "joke",
            "fortune",
            "git",
            "man",
          ],
        },
      ];

      return {
        output: (
          <div className="space-y-4">
            {groups.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <p className="font-semibold text-foreground">{group.title}</p>
                <div className="grid grid-cols-[7rem_1fr] gap-y-1">
                  {group.commands.map((name) => {
                    const command = COMMANDS[name];
                    if (!command || command.hidden) return null;

                    return (
                      <div key={name} className="contents">
                        <span>
                          <Cmd run={run} command={name} />
                        </span>
                        <span className="text-muted">
                          {command.description}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <Dim>
              Tip: Tab autocompletes · ↑ ↓ browse history · Ctrl+L clears ·
              click commands to execute them.
            </Dim>
          </div>
        ),
      };
    },
  },

  welcome: {
    description: "Start here — portfolio introduction",
    aliases: ["intro"],
    run: ({ run }) => ({
      output: (
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="text-accent font-semibold">
              Welcome to Sushank's digital workspace.
            </p>
            <p className="text-foreground font-semibold text-lg">
              Sushank Ghimire
            </p>
            <p>Full-stack Developer</p>
            <p className="text-muted">
              I build web applications, experiment with ideas, and turn problems
              into useful software.
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-foreground font-semibold">Start exploring:</p>
            <p>
              <Cmd run={run} command="about" /> — Get to know me
            </p>
            <p>
              <Cmd run={run} command="projects" /> — Explore my work
            </p>
            <p>
              <Cmd run={run} command="skills" /> — See my technologies
            </p>
            <p>
              <Cmd run={run} command="contact" /> — Get in touch
            </p>
            <p>
              <Cmd run={run} command="guide" /> — Learn terminal commands
            </p>
          </div>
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

  education: {
    description: "Academic background",
    run: () => ({
      output: (
        <div className="space-y-2">
          <div>
            <p className="font-semibold text-foreground">
              B.Sc. Computer Science and Information Technology
            </p>
            <p>Tribhuvan University</p>
            <p className="text-muted">2024 – 2028</p>
          </div>
          <Dim>Learning, building, and growing through technology.</Dim>
        </div>
      ),
    }),
  },

  skills: {
    description: "Technologies used across my projects",
    run: () => {
      const sorted = getSkills();

      return {
        output: (
          <div className="space-y-2">
            <p className="text-muted">
              {sorted.length} technologies found across my projects.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {sorted.map(([technology]) => (
                <Tag key={technology}>{technology}</Tag>
              ))}
            </div>
          </div>
        ),
      };
    },
  },

  stack: {
    description: "Explore my technology stack",
    aliases: ["tech"],
    run: () => {
      const skills = getSkills();
      const groups: Record<string, string[]> = {
        Frontend: [
          "React",
          "Next.js",
          "JavaScript",
          "TypeScript",
          "Tailwind CSS",
        ],
        Backend: ["Node.js", "Express", "Go", "Gin"],
        Database: ["PostgreSQL", "MongoDB", "Supabase"],
        Mobile: ["React Native", "Expo"],
        Tools: ["Git", "Docker"],
      };

      const available = new Set(skills.map(([name]) => name));

      return {
        output: (
          <div className="space-y-3">
            {Object.entries(groups).map(([category, technologies]) => {
              const matched = technologies.filter((tech) =>
                available.has(tech),
              );
              if (!matched.length) return null;

              return (
                <div key={category} className="space-y-1">
                  <p className="font-semibold text-foreground">{category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {matched.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              );
            })}
            <Dim>
              Run <span className="text-foreground">skills</span> for the full
              technology list.
            </Dim>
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
            <ExtLink href={GITHUB_URL}>ghimire-sushank</ExtLink>
          </p>
          <p className="pt-1">
            <Dim>Prefer to write here? → </Dim>
            <Cmd run={run} command="open contact" />
          </p>
        </div>
      ),
    }),
  },

  socials: {
    description: "Find me around the internet",
    run: () => ({
      output: (
        <div className="space-y-2">
          <p className="font-semibold text-foreground">Find me online</p>
          <p>
            <Dim>github </Dim>
            <ExtLink href={GITHUB_URL}>ghimire-sushank</ExtLink>
          </p>
          <p>
            <Dim>linkedin </Dim>
            <ExtLink href={LINKEDIN}>sushank-ghimire</ExtLink>
          </p>
          <p>
            <Dim>website </Dim>
            <ExtLink href={SITE}>ghimiresushank.com.np</ExtLink>
          </p>
          <p>
            <Dim>email </Dim>
            <ExtLink href={`mailto:${EMAIL}`}>{EMAIL}</ExtLink>
          </p>
        </div>
      ),
    }),
  },

  blog: {
    description: "Get the published blog",
    usage: "blog [number | name]",
    run: ({ args, run }) => {
      const blogs = getBlogs();

      if (args.length) {
        const query = args.join(" ").toLowerCase();
        const numericIndex = /^\d+$/.test(query) ? Number(query) : null;

        const blog =
          numericIndex !== null
            ? blogs[numericIndex - 1]
            : blogs.find(
                (post) =>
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
            {blogs.length ? (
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
            ) : (
              <Dim>No published blog posts found.</Dim>
            )}
            <Dim>Type “blog &lt;number&gt;” for details.</Dim>
          </div>
        ),
      };
    },
  },

  find: {
    description: "Search projects, blogs, and technologies",
    aliases: ["search"],
    usage: "find <keyword>",
    run: ({ args, run }) => {
      const query = args.join(" ").trim().toLowerCase();

      if (!query) {
        return {
          error: true,
          output: <p>Usage: find &lt;keyword&gt;</p>,
        };
      }

      const projectMatches = projects.filter((project) =>
        [project.title, project.description, ...(project.technologies ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(query),
      );

      const blogMatches = getBlogs().filter((blog) =>
        [blog.title, blog.description, blog.slug, ...(blog.tags ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(query),
      );

      return {
        output: (
          <div className="space-y-3">
            <p className="text-muted">
              Search results for{" "}
              <span className="text-foreground">"{query}"</span>
            </p>

            {projectMatches.length > 0 && (
              <div className="space-y-1">
                <p className="font-semibold text-foreground">
                  Projects ({projectMatches.length})
                </p>
                {projectMatches.map((project) => (
                  <p key={project.title}>
                    <Cmd
                      run={run}
                      command={`projects ${project.title}`}
                      label={project.title}
                    />
                  </p>
                ))}
              </div>
            )}

            {blogMatches.length > 0 && (
              <div className="space-y-1">
                <p className="font-semibold text-foreground">
                  Blog posts ({blogMatches.length})
                </p>
                {blogMatches.map((blog) => (
                  <p key={blog.slug}>
                    <ExtLink href={`/blog/${blog.slug}`}>{blog.title}</ExtLink>
                  </p>
                ))}
              </div>
            )}

            {!projectMatches.length && !blogMatches.length && (
              <Dim>No matching projects or blog posts found.</Dim>
            )}
          </div>
        ),
      };
    },
  },

  explore: {
    description: "Explore the portfolio",
    run: ({ run }) => ({
      output: (
        <div className="space-y-2">
          <p className="font-semibold text-foreground">Explore the workspace</p>
          <p>
            <Cmd run={run} command="projects" /> — Featured projects
          </p>
          <p>
            <Cmd run={run} command="experience" /> — Professional experience
          </p>
          <p>
            <Cmd run={run} command="education" /> — Academic background
          </p>
          <p>
            <Cmd run={run} command="stack" /> — Technology stack
          </p>
          <p>
            <Cmd run={run} command="blog" /> — Articles and writing
          </p>
          <p>
            <Cmd run={run} command="socials" /> — Online profiles
          </p>
        </div>
      ),
    }),
  },

  hire: {
    description: "Discuss work and collaboration",
    aliases: ["work"],
    run: ({ run }) => ({
      output: (
        <div className="space-y-2">
          <p className="font-semibold text-foreground">
            Have a project in mind?
          </p>
          <p className="text-muted">
            I'm interested in full-stack development opportunities, meaningful
            products, and collaborations.
          </p>
          <p>
            <Dim>Get in touch → </Dim>
            <Cmd run={run} command="contact" />
          </p>
        </div>
      ),
    }),
  },

  status: {
    description: "Check developer availability",
    aliases: ["availability"],
    run: () => ({
      output: (
        <div className="space-y-1">
          <p>
            <Tag>Open to opportunities</Tag>
          </p>
          <p className="text-muted">
            Interested in full-stack development, meaningful products, and
            collaborations.
          </p>
        </div>
      ),
    }),
  },

  resume: {
    description: "Open my résumé",
    aliases: ["cv"],
    run: () => ({
      output: (
        <div className="space-y-1">
          <p className="font-semibold text-foreground">Résumé</p>
          <p className="text-muted">Open the PDF résumé in a new tab.</p>
          <ExtLink href="/resume.pdf">View résumé →</ExtLink>
          <Dim>Make sure your PDF is available at public/resume.pdf.</Dim>
        </div>
      ),
    }),
  },

  guide: {
    description: "Learn how to use this terminal",
    aliases: ["tutorial"],
    run: ({ run }) => ({
      output: (
        <div className="space-y-2">
          <p className="font-semibold text-foreground">Terminal guide</p>
          <p>1. Type a command and press Enter.</p>
          <p>2. Use Tab to autocomplete command names.</p>
          <p>3. Use ↑ and ↓ to navigate command history.</p>
          <p>4. Use Ctrl+L to clear the terminal.</p>
          <p>5. Commands can accept arguments.</p>
          <div className="border-t border-border pt-2 space-y-1">
            <p className="text-foreground font-semibold">Try these:</p>
            <p>
              <Cmd run={run} command="projects 1" />
            </p>
            <p>
              <Cmd run={run} command="find react" />
            </p>
            <p>
              <Cmd run={run} command="blog" />
            </p>
            <p>
              <Cmd run={run} command="neofetch" />
            </p>
            <p>
              <Cmd run={run} command="help" />
            </p>
          </div>
        </div>
      ),
    }),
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
    run: () => ({ output: <p>guest</p> }),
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
    run: ({ argument }) => ({
      output: <p>{argument || "\u00A0"}</p>,
    }),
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
    run: () => {
      const info = [
        ["OS", "Portfolio Linux"],
        ["Host", "ghimiresushank.com.np"],
        ["Kernel", "Next.js"],
        ["Uptime", "Always building"],
        ["Packages", "React, TypeScript"],
        ["Shell", "portfolio-shell"],
        ["Role", "Full-stack Developer"],
        ["DE", "Minimal UI"],
        ["WM", "Motion"],
        ["Terminal", "Web Terminal"],
      ] as const;

      const left = [
        "        .--.",
        "       |o_o |",
        "       |:_/ |",
        "      //   \\\\ \\",
        "     (|     | )",
        "    /'\\_   _/`\\",
        "    \\___)=(___/",
      ];

      const labelWidth = Math.max(...info.map(([label]) => label.length));

      const right = [
        "sushank@ghimire",
        "------------------------------",
        ...info.map(
          ([label, value]) => `${label.padEnd(labelWidth)} : ${value}`,
        ),
      ];

      const output = Array.from(
        { length: Math.max(left.length, right.length) },
        (_, index) => `${(left[index] ?? "").padEnd(24)}${right[index] ?? ""}`,
      );

      return {
        output: (
          <pre className="overflow-x-auto whitespace-pre leading-5 text-(--terminal-output,inherit)">
            {output.join("\n")}
          </pre>
        ),
      };
    },
  },

  version: {
    description: "Display portfolio version",
    aliases: ["ver"],
    run: () => ({
      output: (
        <div className="space-y-1">
          <p className="font-semibold text-foreground">Sushank Portfolio</p>
          <p>Version: 2.0.0</p>
          <p>Environment: Production</p>
          <p>Framework: Next.js</p>
          <p className="text-muted">
            A personal portfolio built with modern web technologies.
          </p>
        </div>
      ),
    }),
  },

  ping: {
    description: "Check portfolio response",
    run: () => ({
      output: (
        <div className="space-y-1">
          <p>
            PING <span className="text-accent">ghimiresushank.com.np</span>
          </p>
          <p className="text-accent">✓ Portfolio interface is responding.</p>
          <Dim>
            This is a local interface check, not a network latency test.
          </Dim>
        </div>
      ),
    }),
  },

  quote: {
    description: "Display a developer quote",
    run: () => ({
      output: (
        <div className="space-y-1">
          <Dim>Random thought</Dim>
          <p className="text-foreground italic">
            "{quotes[Math.floor(Math.random() * quotes.length)]}"
          </p>
        </div>
      ),
    }),
  },

  man: {
    description: "Read command documentation",
    usage: "man <command>",
    run: ({ args }) => {
      const name = args[0]?.toLowerCase();

      if (!name) {
        return {
          error: true,
          output: <p>Usage: man &lt;command&gt;</p>,
        };
      }

      const entry =
        COMMANDS[name] ??
        Object.values(COMMANDS).find((command) =>
          command.aliases?.includes(name),
        );

      if (!entry) {
        return {
          error: true,
          output: <p>No manual entry for {name}.</p>,
        };
      }

      return {
        output: (
          <div className="space-y-2">
            <p className="font-semibold text-foreground uppercase">{name}</p>
            <p>{entry.description}</p>
            {entry.usage && (
              <p>
                <Dim>Usage: </Dim>
                {entry.usage}
              </p>
            )}
            {entry.aliases?.length ? (
              <p>
                <Dim>Aliases: </Dim>
                {entry.aliases.join(", ")}
              </p>
            ) : null}
          </div>
        ),
      };
    },
  },

  matrix: {
    description: "Enter the Matrix",
    run: () => ({
      output: (
        <div className="space-y-1 font-mono">
          <p className="text-accent">Wake up, developer...</p>
          <p>Follow the white rabbit.</p>
          <p className="text-accent">
            01001000 01100101 01101100 01101100 01101111
          </p>
          <Dim>The Matrix has you.</Dim>
        </div>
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

  coffee: {
    description: "Get your daily developer fuel",
    run: () => ({
      output: (
        <div className="space-y-1">
          <p className="font-semibold text-foreground">
            ☕ Coffee.exe launched
          </p>
          <p>Initializing caffeine levels...</p>
          <p className="text-accent">████████████████ 100%</p>
          <Dim>Ready to turn caffeine into code.</Dim>
        </div>
      ),
    }),
  },

  joke: {
    description: "Get a random programming joke",
    run: () => {
      const jokes = [
        "Why do programmers prefer dark mode? Because light attracts bugs.",
        "There are 10 types of people: those who understand binary and those who don't.",
        "A SQL query walks into a bar and asks: Can I join you?",
        "Why did the developer go broke? Because they used up all their cache.",
        "Debugging: Being the detective in a crime movie where you're also the murderer.",
        "Why do Java developers wear glasses? Because they don't C#.",
      ];

      return {
        output: (
          <div className="space-y-1">
            <Dim>Today's debugging therapy:</Dim>
            <p>{jokes[Math.floor(Math.random() * jokes.length)]}</p>
          </div>
        ),
      };
    },
  },

  fortune: {
    description: "Get a random developer fortune",
    run: () => {
      const fortunes = [
        "Your next bug is hiding in plain sight.",
        "Great things take time. So does npm install.",
        "The best code is the code you don't have to write.",
        "One commit at a time. That's how products are built.",
        "Your future self will thank you for writing that documentation.",
        "Keep building. Your next idea might be your best one.",
      ];

      return {
        output: (
          <div className="space-y-1">
            <Dim>Developer fortune</Dim>
            <p className="text-foreground">
              {fortunes[Math.floor(Math.random() * fortunes.length)]}
            </p>
          </div>
        ),
      };
    },
  },

  git: {
    description: "Explore simulated Git commands",
    usage: "git <status | log | branch>",
    run: ({ args }) => {
      const subcommand = args[0]?.toLowerCase();

      if (subcommand === "status") {
        return {
          output: (
            <div className="space-y-1">
              <p>
                On branch <span className="text-accent">main</span>
              </p>
              <p className="text-accent">Your working tree is clean.</p>
              <Dim>Nothing to commit, keep building.</Dim>
            </div>
          ),
        };
      }

      if (subcommand === "log") {
        return {
          output: (
            <div className="space-y-1">
              <p>
                <span className="text-accent">●</span> feat: build useful things
              </p>
              <p>
                <span className="text-accent">●</span> fix: solve yesterday's
                bugs
              </p>
              <p>
                <span className="text-accent">●</span> init: start something
                meaningful
              </p>
              <Dim>Simulated commit history.</Dim>
            </div>
          ),
        };
      }

      if (subcommand === "branch") {
        return {
          output: (
            <p>
              <span className="text-accent">* main</span>
            </p>
          ),
        };
      }

      return {
        output: (
          <div className="space-y-1">
            <p>Usage: git &lt;command&gt;</p>
            <p>Available: status, log, branch</p>
          </div>
        ),
      };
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
