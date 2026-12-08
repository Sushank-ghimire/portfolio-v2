"use client";

import type { ComponentType } from "react";
import {
  GraduationCap,
  Layers,
  FolderGit2,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { useDesktopStore } from "@/store/desktop-store";
import { WindowContent } from "../window-content";
import Link from "next/link";

type Icon = ComponentType<{ className?: string }>;

/* Edit the content here, the markup below doesn't need to change. */
const FACTS: { label: string; value: string; icon: Icon }[] = [
  { label: "Currently studying", value: "B.Sc. CSIT", icon: GraduationCap },
  { label: "Main focus", value: "Full-stack development", icon: Layers },
];

const INTERESTS = [
  "Thoughtful digital experiences",
  "Solving practical problems",
  "Software engineering × technology",
];

export function AboutWindow() {
  const openWindow = useDesktopStore((state) => state.openWindow);

  return (
    <WindowContent
      eyebrow="01 / Introduction"
      title="Hey, I'm Sushank."
      description="A full-stack developer interested in building thoughtful digital experiences, solving practical problems, and exploring the intersection of software engineering and technology."
    >
      {/* @container makes children respond to the window's width */}
      <div className="@container space-y-6">
        {/* Facts */}
        <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
          {FACTS.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="group flex items-start gap-3 rounded-xl border border-border bg-background p-4 transition-colors duration-200 hover:border-border-hover hover:bg-surface-hover/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent transition-transform duration-200 group-hover:scale-105">
                <Icon className="h-4 w-4" />
              </span>

              <div className="min-w-0">
                <p className="text-xs text-muted">{label}</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interests */}
        <section aria-labelledby="about-interests" className="space-y-3">
          <h3
            id="about-interests"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted"
          >
            What drives me
          </h3>

          <ul className="flex flex-wrap gap-2">
            {INTERESTS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground/90 transition-colors hover:border-accent/30 hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Next steps: guide the visitor instead of leaving a dead end */}
        <section
          aria-label="Next steps"
          className="grid grid-cols-1 gap-3 border-t border-border pt-6 @md:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => openWindow("projects")}
            className="group flex items-center justify-between gap-3 rounded-xl border border-accent/20 bg-accent-soft px-4 py-3 text-left outline-none transition-all duration-200 hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent/60 active:scale-[0.99]"
          >
            <span className="flex items-center gap-3">
              <FolderGit2 className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">
                See my projects
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <Link
            type="button"
            href={"/blog"}
            className="group flex items-center justify-between gap-3 rounded-xl border border-accent/20 bg-background px-4 py-3 text-left outline-none transition-all duration-200 hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent/60 active:scale-[0.99]"
          >
            <span className="flex items-center gap-3">
              <span className="text-sm font-medium text-foreground">
                Read my blogs
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => openWindow("contact")}
            className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3 text-left outline-none transition-all duration-200 hover:border-border-hover hover:bg-surface-hover/40 focus-visible:ring-2 focus-visible:ring-accent/60 active:scale-[0.99]"
          >
            <span className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted transition-colors group-hover:text-foreground" />
              <span className="text-sm font-medium text-foreground">
                Get in touch
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </section>
      </div>
    </WindowContent>
  );
}
