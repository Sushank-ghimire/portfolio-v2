import { SectionHeading } from "./section-heading";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionHeading id="about-heading">About</SectionHeading>
      <div className="space-y-6 text-base leading-7 text-muted">
        <p>
          I'm Sushank Ghimire, a full-stack developer with 2+ years of
          experience building scalable and user-focused web applications. I'm
          currently pursuing a Bachelor of Science in Computer Science and
          Information Technology at Tribhuvan University.
        </p>

        <p>
          I work across both frontend and backend development, with experience
          using JavaScript, TypeScript, Python, React, Next.js, Express.js,
          Flask, SQL, and MongoDB. I enjoy building clean, maintainable
          applications and solving technical problems with practical and
          scalable solutions.
        </p>

        <p>
          As a freelance software developer, I've worked on projects including
          real-time collaboration tools, URL shorteners, and multi-format file
          conversion applications. I'm also interested in AI/ML and Data Science
          and enjoy exploring how technology can be used to solve real-world
          problems.
        </p>
      </div>
    </section>
  );
}
