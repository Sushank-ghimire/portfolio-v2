"use client";

import { Terminal } from "lucide-react";
import ModalBackdrop from "@/components/contact/modal/modal-backdrop";
import ModalCloseButton from "@/components/contact/modal/modal-close-button";
import type { ContactModalProps } from "@/components/contact/contact-types";
import { useModalLifecycle } from "@/hooks/modal/use-modal-lifecycle";
import { useDesktopSounds } from "../desktop/audio/desktop-audio-provider";

interface DeveloperModeModalProps extends ContactModalProps {
  isDeveloperMode: boolean;
  onToggleDeveloperMode: () => void;
}

export default function DeveloperModeModal({
  isOpen,
  onClose,
  isDeveloperMode,
  onToggleDeveloperMode,
}: DeveloperModeModalProps) {
  const { shouldRender, visible } = useModalLifecycle({
    isOpen,
    onClose,
  });

  const { playSound } = useDesktopSounds();

  if (!shouldRender) return null;

  const handleToggle = () => {
    playSound("open");
    onToggleDeveloperMode();
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ease-out ${
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="developer-mode-title"
    >
      <ModalBackdrop onClose={onClose} />

      <div
        id="developer-mode-modal"
        className={`relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl transition-all duration-300 ease-out ${
          visible ? "translate-y-0 scale-100" : "translate-y-3 scale-[0.98]"
        }`}
      >
        <div className="h-px w-full bg-linear-to-r from-transparent via-accent to-transparent" />

        <ModalCloseButton onClose={onClose} />

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
              <Terminal className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                System preferences
              </p>
              <h2
                id="developer-mode-title"
                className="text-lg font-semibold text-foreground"
              >
                Developer Mode
              </h2>
            </div>
          </div>

          {/* Status */}
          <div className="mb-6 rounded-xl border border-border bg-background p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted">Current status</span>

              <span
                className={`flex items-center gap-2 text-xs font-medium ${
                  isDeveloperMode ? "text-accent" : "text-muted"
                }`}
              >
                {isDeveloperMode ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <p className="text-sm text-foreground">
                {isDeveloperMode
                  ? "Developer environment is currently enabled."
                  : "You're currently viewing the standard experience."}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-7">
            <h3 className="mb-2 text-sm font-medium text-foreground">
              {isDeveloperMode
                ? "Leaving developer mode?"
                : "Ready to explore?"}
            </h3>

            <p className="text-sm leading-relaxed text-muted">
              {isDeveloperMode
                ? "Switch back to the standard experience and hide developer-specific features."
                : "Enable the developer experience to explore additional technical details, interactive elements, and behind-the-scenes information."}
            </p>
          </div>

          {/* Action */}
          <button
            type="button"
            onClick={handleToggle}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-[#134e4a] transition-all duration-200 hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isDeveloperMode ? (
              <>Exit Developer Mode</>
            ) : (
              <>Enter Developer Mode</>
            )}
          </button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            <span className="font-mono">ESC</span> to close this window
          </p>
        </div>
      </div>
    </div>
  );
}
