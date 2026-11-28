"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Star, FolderGit2, Mail } from "lucide-react";
import { useDesktopStore } from "@/store/desktop-store";
import { WindowContent } from "../window-content";
import { Project, projects } from "@/constants/portfolio";

const isGithub = (href: string) => href.includes("github.com");

/* Falls back to a styled placeholder if an image fails to load */
function ProjectImage({ title, src }: { title: string; src: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border-b border-border bg-surface-hover/40">
      {failed ? (
        <div className="flex h-full items-center justify-center font-mono text-3xl font-semibold text-accent/40">
          {title.charAt(0)}
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${title} preview`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const github = isGithub(project.href);
  const stat = project.stat;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-all duration-200 focus-within:ring-2 focus-within:ring-accent/60 hover:border-accent/40">
      <ProjectImage title={project.title} src={project.image} />

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
            {/* Stretched link: the whole card is clickable */}
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="outline-none after:absolute after:inset-0"
            >
              {project.title}
            </a>
          </h3>

          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>

        <p className="text-pretty text-xs leading-relaxed text-muted">
          {project.description}
        </p>

        {project.technologies && project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between pt-2 font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            {github ? (
              <FolderGit2 className="h-3.5 w-3.5" />
            ) : (
              <ArrowUpRight className="h-3.5 w-3.5" />
            )}
            {github ? "View on GitHub" : "Visit live site"}
          </span>

          {stat && (
            <span className="flex items-center gap-1 text-accent">
              {stat.icon === "star" ? (
                <Star className="h-3.5 w-3.5" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {stat.value}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsWindow() {
  const openWindow = useDesktopStore((state) => state.openWindow);

  return (
    <WindowContent
      eyebrow="02 / Work"
      title="Things I've built."
      description="A selection of projects, from company websites to full-stack apps and mobile experiments."
    >
      <div className="@container space-y-6">
        <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => openWindow("contact")}
          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-accent/20 bg-accent-soft px-4 py-3 text-left outline-none transition-all duration-200 hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent/60 active:scale-[0.99]"
        >
          <span className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-accent">
              Have a project in mind? Let's talk
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </WindowContent>
  );
}
