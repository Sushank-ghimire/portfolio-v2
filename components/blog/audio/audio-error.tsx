import { AlertCircle, X } from "lucide-react";

type AudioErrorProps = {
  message: string;
  onDismiss: () => void;
};

export function AudioError({ message, onDismiss }: AudioErrorProps) {
  return (
    <div
      role="alert"
      className="flex max-w-md items-start gap-2.5 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-300"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

      <p className="min-w-0 flex-1 leading-snug">{message}</p>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss error"
        className="-m-1 shrink-0 rounded p-1 text-red-300/70 outline-none transition hover:text-red-200 focus-visible:ring-2 focus-visible:ring-red-400/50"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
