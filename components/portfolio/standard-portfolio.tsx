import Footer from "@/components/footer/footer";
import { PortfolioShell } from "@/components/layout/portfolio-shell";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { WritingSection } from "@/components/sections/writing";

export function StandardPortfolio() {
  return (
    <PortfolioShell>
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <WritingSection />
      <Footer />
    </PortfolioShell>
  );
}
