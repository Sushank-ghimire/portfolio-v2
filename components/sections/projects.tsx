import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/constants/portfolio";
import { SectionHeading } from "./section-heading";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mt-32 scroll-mt-24"
    >
      <SectionHeading id="projects-heading">Projects</SectionHeading>

      <div className="group/list space-y-16">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <div className="flex pt-6 gap-2 flex-row">
        <a
          href="https://github.com/Sushank-ghimire"
          className="
            group
            inline-flex items-center gap-2
            font-bold text-md text-foreground
            transition-colors duration-200
            hover:text-accent
          "
        >
          View Full Project Archive
          <span
            aria-hidden="true"
            className="
              inline-block
              transition-transform
              duration-200
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              font-medium
            "
          >
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
