"use client";

import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
];

const SECTION_IDS = navigation.map(({ href }) => href.slice(1));

const ACTIVATION_LINE = 0.35;

export function SideNavigation() {
  const [activeSection, setActiveSection] = useState(SECTION_IDS[0]);

  const isLocked = useRef(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => {
    let frame = 0;

    const getActiveSection = () => {
      const present = SECTION_IDS.filter((id) => document.getElementById(id));
      if (present.length === 0) return null;

      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;

      if (atBottom) return present[present.length - 1];

      const line = window.innerHeight * ACTIVATION_LINE;
      let current = present[0];

      for (const id of present) {
        const top = document.getElementById(id)!.getBoundingClientRect().top;
        if (top <= line) current = id;
      }

      return current;
    };

    const update = () => {
      frame = 0;
      if (isLocked.current) {
        clearTimeout(unlockTimer.current);
        unlockTimer.current = setTimeout(() => {
          isLocked.current = false;
        }, 150);
        return;
      }

      const next = getActiveSection();
      if (next) setActiveSection((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(unlockTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleClick = (id: string) => {
    setActiveSection(id);
    isLocked.current = true;
    clearTimeout(unlockTimer.current);
    unlockTimer.current = setTimeout(() => {
      isLocked.current = false;
    }, 200);
  };

  return (
    <nav aria-label="Primary navigation" className="mt-16 hidden lg:block">
      <ul className="space-y-5">
        {navigation.map((item) => {
          const id = item.href.slice(1);
          const active = activeSection === id;

          return (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => handleClick(id)}
                aria-current={active ? "location" : undefined}
                className="group flex items-center gap-4 outline-none"
              >
                <span
                  className={[
                    "h-px transition-all duration-300",
                    active
                      ? "w-16 bg-foreground"
                      : "w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground group-focus-visible:w-16 group-focus-visible:bg-foreground",
                  ].join(" ")}
                />

                <span
                  className={[
                    "text-xs font-bold uppercase tracking-[0.18em] transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground",
                  ].join(" ")}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
