import ExperienceCard from "@/components/experience/experience-card";
import { experience } from "@/constants/portfolio";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  const RESUME_LINK =
    process.env.RESUME_LINK ||
    "https://ghimiresushank.com.np/Sushank_Ghimire.pdf";
  return (
    <section id="experience" className="mt-32 scroll-mt-24">
      <SectionHeading id="experience-heading">Experience</SectionHeading>
      <div className="group/list space-y-6">
        {experience.map((item) => (
          <ExperienceCard key={item.role} item={item} />
        ))}
      </div>
      <div className="flex mt-3 gap-2 flex-row">
        <a
          href={RESUME_LINK}
          className="
            group
            inline-flex items-center gap-2
            font-bold text-md text-foreground
            transition-colors duration-200
            hover:text-accent
          "
        >
          View Full Résumé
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
