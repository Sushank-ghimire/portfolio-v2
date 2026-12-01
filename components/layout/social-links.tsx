"use client";

import Link from "next/link";
import type { IconType } from "react-icons";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiBookOpen, FiMail } from "react-icons/fi";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@animate-ui/react/primitives/tooltip";

interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

const socialLinks: SocialLink[] = [
  {
    label: "Blog",
    href: "/blog",
    icon: FiBookOpen,
  },
  {
    label: "GitHub",
    href: "https://github.com/Sushank-ghimire",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sushank-ghimire",
    icon: FaLinkedin,
  },
  {
    label: "Mail",
    href: "mailto:contact@ghimiresushank.com.np",
    icon: FiMail,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/sushank.ghimire.np",
    icon: FaFacebook,
  },
];

const TOOLTIP_CLASS =
  "z-50 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground shadow-lg";

const LINK_CLASS = `
  rounded-md text-muted outline-none
  transition duration-200
  hover:-translate-y-0.5 hover:text-accent
  focus-visible:text-accent focus-visible:ring-2 focus-visible:ring-accent/60
`;

export function SocialLinks() {
  return (
    <TooltipProvider openDelay={150}>
      <div className="flex items-center gap-5 sm:pt-6">
        {socialLinks.map(({ label, href, icon: Icon }) => {
          const isInternal = href.startsWith("/");
          const isMail = href.startsWith("mailto:");

          const content = <Icon className="h-5 w-5" aria-hidden="true" />;

          return (
            <Tooltip key={label} side="top" sideOffset={10}>
              <TooltipTrigger asChild>
                {isInternal ? (
                  <Link href={href} aria-label={label} className={LINK_CLASS}>
                    {content}
                  </Link>
                ) : (
                  <a
                    href={href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noreferrer"}
                    aria-label={label}
                    className={LINK_CLASS}
                  >
                    {content}
                  </a>
                )}
              </TooltipTrigger>

              <TooltipContent className={TOOLTIP_CLASS}>{label}</TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
