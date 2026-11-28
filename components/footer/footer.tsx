"use client";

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

      <p className="mt-8 border-t border-border pt-5 text-xs text-muted-dark">
        © {new Date().getFullYear()} Sushank Ghimire. All rights reserved.
      </p>

      <MascotAction />
    </footer>
  );
}

function Span({ text }: { text: string }) {
  return <span className="text-foreground">{text}</span>;
}
