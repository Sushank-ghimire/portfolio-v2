"use client";

import { Mail, FolderGit2, ArrowUpRight, MessageSquare } from "lucide-react";
import { WindowContent } from "../window-content";
import { useContactForm } from "@/hooks/form/use-contact-form";
import { ContactTerminal } from "./contact-terminal";

const LINKS = [
  {
    label: "Send me an email",
    detail: "contact@ghimiresushank.com.np",
    href: "mailto:contact@ghimiresushank.com.np",
    icon: Mail,
    external: false,
  },
  {
    label: "Explore my GitHub",
    detail: "Sushank-ghimire",
    href: "https://github.com/Sushank-ghimire",
    icon: FolderGit2,
    external: true,
  },
];

export function ContactWindow() {
  const contact = useContactForm();

  return (
    <WindowContent
      eyebrow="05 / Get in touch"
      title="Let's connect."
      description="Have an interesting project, opportunity or idea? I'd love to hear about it."
    >
      <div className="@container space-y-8">
        <div className="grid grid-cols-1 gap-3 @lg:grid-cols-2">
          {LINKS.map(({ label, detail, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group flex items-center gap-3 rounded-xl border border-border bg-background p-4 outline-none transition-all duration-200 hover:border-accent/40 hover:bg-surface-hover/40 focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <Icon className="h-4 w-4" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                  {label}
                </span>
                <span className="block truncate text-xs text-muted">
                  {detail}
                </span>
              </span>

              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          ))}
        </div>

        <section aria-labelledby="contact-send" className="space-y-3">
          <h3
            id="contact-send"
            className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted"
          >
            <MessageSquare className="h-3.5 w-3.5 text-accent" />
            Or send a message right here
          </h3>

          <ContactTerminal {...contact} />
        </section>
      </div>
    </WindowContent>
  );
}
