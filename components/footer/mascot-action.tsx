"use client";

import { useState } from "react";
import { Terminal, MessageSquare } from "lucide-react";
import { FooterMascot } from "@/components/footer/mascot";
import ContactModal from "@/components/contact/modal/contact-modal";
import DeveloperModeModal from "@/components/developer/developer-mode-modal";
import { useDesktopStore } from "@/store/desktop-store";

export default function MascotAction() {
  const { isDeveloperMode, enterDeveloperMode, exitDeveloperMode } =
    useDesktopStore();
  const [contactOpen, setContactOpen] = useState(false);
  const [developerOpen, setDeveloperOpen] = useState(false);

  const modalOpen = contactOpen || developerOpen;

  const handleOpen = () => {
    const isLargeScreen = window.matchMedia("(min-width: 768px)").matches;

    if (isLargeScreen) {
      setDeveloperOpen(true);
    } else {
      setContactOpen(true);
    }
  };

  const handleToggleDeveloperMode = () => {
    if (isDeveloperMode) {
      exitDeveloperMode();
    } else {
      enterDeveloperMode();
    }
  };

  return (
    <>
      <div
        className="
          fixed right-1 bottom-1 z-40 flex flex-col items-center p-1
          sm:right-4 sm:bottom-4
          lg:right-8 lg:bottom-8
        "
      >
        <FooterMascot />

        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={modalOpen}
          aria-controls={
            developerOpen ? "developer-mode-modal" : "contact-modal"
          }
          onClick={handleOpen}
          className="
            -mt-2 inline-flex items-center gap-1.5 rounded-full
            border border-border bg-surface/90 px-3 py-1.5
            text-xs font-medium text-muted backdrop-blur
            outline-none transition-all duration-200
            hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent
            focus-visible:ring-2 focus-visible:ring-accent/60
          "
        >
          <span className="hidden md:inline-flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5" />
            Developer mode
          </span>
          <span className="inline-flex items-center gap-1.5 md:hidden">
            <MessageSquare className="h-3.5 w-3.5" />
            Say hi
          </span>
        </button>
      </div>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <DeveloperModeModal
        isOpen={developerOpen}
        onClose={() => setDeveloperOpen(false)}
        isDeveloperMode={isDeveloperMode}
        onToggleDeveloperMode={handleToggleDeveloperMode}
      />
    </>
  );
}
