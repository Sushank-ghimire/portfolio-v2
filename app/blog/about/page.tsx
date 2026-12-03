import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sushank Ghimire, a full-stack developer from Kathmandu, Nepal, and what this blog is about.",
  alternates: { canonical: "/blog/about" },
};

const FACTS = [
  { label: "Based in", value: "Kathmandu, Nepal" },
  { label: "Role", value: "Junior Full-Stack Developer" },
  { label: "Studying", value: "B.Sc. CSIT, Tribhuvan University" },
  {
    label: "Works with",
    value: "TypeScript, React, Next.js, Node.js, Go, Python",
  },
] as const;

const LINKS = [
  { label: "Portfolio", href: "https://ghimiresushank.com.np" },
  { label: "Blog", href: "https://ghimiresushank.com.np/blog" },
  { label: "GitHub", href: "https://github.com/Sushank-ghimire" },
  { label: "LinkedIn", href: "https://linkedin.com/in/sushank-ghimire" },
  {
    label: "Résumé (PDF)",
    href: "https://ghimiresushank.com.np/Sushank_Ghimire.pdf",
  },
  { label: "Email", href: "mailto:contact@ghimiresushank.com.np" },
] as const;

const linkClass =
  "font-medium text-blog-link underline decoration-blog-link/30 underline-offset-4 transition-colors hover:text-blog-link-hover hover:decoration-current";

export default function AboutPage() {
  return (
    <main id="main-content" className="blog-container min-h-screen pb-24 pt-14">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-blog-heading sm:text-5xl">
          About
        </h1>

        <p className="mt-5 text-pretty text-base leading-8 text-blog-body sm:text-lg">
          Hi, I&apos;m Sushank. I build accessible, thoughtful, and performant
          experiences for the web.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,640px)_280px] lg:justify-between">
        <div className="space-y-12">
          <section aria-labelledby="who">
            <h2
              id="who"
              className="mb-4 border-b border-blog-divider pb-3 text-2xl font-semibold tracking-tight text-blog-heading"
            >
              Who I am
            </h2>

            <div className="space-y-5 leading-8 text-blog-body">
              <p>
                I&apos;m a full-stack developer from Kathmandu, Nepal, with more
                than two years of experience building scalable, user-focused web
                applications. I work across the frontend and the backend, and I
                like clean, maintainable code and practical solutions.
              </p>

              <p>
                I previously worked as a Junior Full-Stack Developer at Januka
                Saving & Credit Co-Operative and am currently pursuing a B.Sc.
                in CSIT at Bhaktapur Multiple Campus. I'm also interested in
                AI/ML and Data Science.
              </p>
            </div>
          </section>

          <section aria-labelledby="blog">
            <h2
              id="blog"
              className="mb-4 border-b border-blog-divider pb-3 text-2xl font-semibold tracking-tight text-blog-heading"
            >
              What this blog is
            </h2>

            <div className="space-y-5 leading-8 text-blog-body">
              <p>
                This is where I write down what I learn while building:
                technical notes, project write-ups, and honest lessons from
                being a developer. I write for the version of me who was
                starting out, and for anyone on a similar path.
              </p>

              <p>
                Browse by topic on the{" "}
                <Link href="/blog/tags" className={linkClass}>
                  tags page
                </Link>
                , or start with{" "}
                <Link href="/blog/my-developer-journey" className={linkClass}>
                  my developer journey
                </Link>
                .
              </p>
            </div>
          </section>

          <section aria-labelledby="contact">
            <h2
              id="contact"
              className="mb-4 border-b border-blog-divider pb-3 text-2xl font-semibold tracking-tight text-blog-heading"
            >
              Get in touch
            </h2>

            <p className="mb-5 leading-8 text-blog-body">
              Have a question, a project, or feedback on an article? I&apos;d
              like to hear from you.
            </p>

            <ul className="flex flex-wrap gap-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block rounded-md border border-blog-divider px-3 py-1.5 text-sm text-blog-body transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside aria-label="Quick facts">
          <dl className="space-y-5 rounded-xl border border-blog-divider p-6 lg:sticky lg:top-24">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs text-blog-meta">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-blog-heading">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </main>
  );
}
