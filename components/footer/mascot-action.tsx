"use client";

import { useState } from "react";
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

  const handleMascotClick = () => {
    const isLargeScreen = window.matchMedia("(min-width: 1024px)").matches;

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
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={modalOpen}
        aria-controls={developerOpen ? "developer-mode-modal" : "contact-modal"}
        onClick={handleMascotClick}
        className="
          fixed right-1 bottom-1 z-40 cursor-pointer p-1
          text-muted transition-all duration-300
          hover:-translate-y-0.5 hover:text-accent
          sm:right-4 sm:bottom-4
          lg:right-8 lg:bottom-8
        "
      >
        <FooterMascot />
      </button>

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
