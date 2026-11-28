import { ArrowUpRight } from "lucide-react";
import { WindowContent } from "../window-content";
import { experience } from "@/constants/portfolio";

const hostname = (href: string) => {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
};

export function ExperienceWindow() {
  return (
    <WindowContent
      eyebrow="03 / Background"
      title="My journey."
      description="My education, development experience and continuous learning journey."
    >
      <ol className="ml-1.5 space-y-4 border-l border-border">
        {experience.map((item) => {
          const isCurrent = /present/i.test(item.period);

          return (
            <li
              key={`${item.company}-${item.period}`}
              className="relative pl-6"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute left-[-4.5px] top-6 h-2 w-2 rounded-full ${
                  isCurrent
                    ? "bg-accent shadow-[0_0_8px_var(--accent)]"
                    : "bg-muted-dark"
                }`}
              />

              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-xl border border-border bg-background p-4 outline-none transition-all duration-200 hover:border-accent/40 hover:bg-surface-hover/40 focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span
                    className={`font-mono text-xs ${
                      isCurrent ? "text-accent" : "text-muted"
                    }`}
                  >
                    {item.period}
                  </span>

                  {isCurrent && (
                    <span className="rounded-full border border-accent/20 bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                      Current
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">{item.company}</p>
                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>

                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                  {hostname(item.href)}
                </p>
              </a>
            </li>
          );
        })}
      </ol>
    </WindowContent>
  );
}
