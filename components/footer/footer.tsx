"use client";

import Link from "next/link";

import MascotAction from "./mascot-action";

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-4 text-muted leading-relaxed">
      <div>
        <p>
          Loosely designed in <Span text="Figma" /> and coded in{" "}
          <Span text="Zed" />
        </p>

        <p>
          by yours truly. Built with <Span text="Next.js" /> and{" "}
          <Span text="Tailwind CSS" />, deployed with
        </p>

        <p>
          <Span text="Vercel" />. All text is set in the Inter typeface.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-dark">
          © {new Date().getFullYear()} Sushank Ghimire. All rights reserved.
        </p>

        <nav aria-label="Footer">
          <Link
            href="/blog"
            className="rounded-md text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            Read the blog
          </Link>
        </nav>
      </div>

      <MascotAction />
    </footer>
  );
}

function Span({ text }: { text: string }) {
  return <span className="text-foreground">{text}</span>;
}
