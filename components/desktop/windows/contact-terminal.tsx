"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CornerDownLeft, RotateCcw } from "lucide-react";
import type { FormData, FormErrors } from "@/components/contact/contact-types";

type Field = "name" | "email" | "message";
type Phase = "input" | "sending" | "failed" | "retry" | "done";
type Kind = "system" | "input" | "success" | "error" | "hint";
type Line = { id: number; kind: Kind; text: string };

const STEPS: {
  field: Field;
  question: string;
  placeholder: string;
  max: number;
}[] = [
  {
    field: "name",
    question: "What's your name?",
    placeholder: "Your name",
    max: 80,
  },
  {
    field: "email",
    question: "Where can I reply?",
    placeholder: "you@example.com",
    max: 254,
  },
  {
    field: "message",
    question: "What would you like to say?",
    placeholder: "Tell me a little about your project...",
    max: 2000,
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactTerminalProps {
  form: FormData;
  errors: FormErrors;
  isSubmitting: boolean;
  submitError: string;
  handleChange: (field: keyof FormData, value: string) => void;
  submit: () => Promise<boolean>;
}

const LINE_STYLE: Record<Kind, string> = {
  system: "text-[var(--terminal-output)]",
  input: "text-foreground",
  success: "text-accent",
  error: "text-[var(--terminal-error)]",
  hint: "text-muted-foreground",
};

export function ContactTerminal({
  form,
  errors,
  submitError,
  handleChange,
  submit,
}: ContactTerminalProps) {
  const nextId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fixing = useRef(false); // true when returning to fix a rejected field
  const sentName = useRef("");

  const makeLine = (kind: Kind, text: string): Line => ({
    id: nextId.current++,
    kind,
    text,
  });

  const [lines, setLines] = useState<Line[]>(() => [
    makeLine("hint", "# Send me a message. Press Enter after each answer."),
    makeLine("system", STEPS[0].question),
  ]);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("input");

  const push = (...items: [Kind, string][]) =>
    setLines((prev) => [...prev, ...items.map(([k, t]) => makeLine(k, t))]);

  const current = STEPS[step];

  /* Keep the newest line in view and the cursor ready */
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  useEffect(() => {
    if (phase === "input") inputRef.current?.focus();
  }, [phase, step]);

  const send = async () => {
    setPhase("sending");
    sentName.current = form.name.trim();
    push(["system", "Sending message..."]);

    let ok = false;
    try {
      ok = await submit();
    } catch {
      ok = false;
    }

    if (ok) {
      const name = sentName.current.split(" ")[0] || "there";
      push([
        "success",
        `✓ Message sent. Thanks, ${name}! I'll get back to you soon.`,
      ]);
      setPhase("done");
    } else {
      setPhase("failed");
    }
  };

  /* Decide what went wrong once the hook has reported it */
  useEffect(() => {
    if (phase !== "failed") return;

    const index = STEPS.findIndex((s) => errors[s.field]);

    if (index !== -1) {
      const { field } = STEPS[index];
      fixing.current = true;
      push(
        ["error", `✗ ${errors[field]}`],
        ["hint", `Fix your ${field} and press Enter.`],
      );
      setStep(index);
      setPhase("input");
    } else {
      push(
        ["error", `✗ ${submitError || "Couldn't send your message."}`],
        ["hint", "Something went wrong on my side. Please try again."],
      );
      setPhase("retry");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (phase !== "input") return;

    const value = form[current.field].trim();

    if (!value) {
      push(["error", `✗ ${current.field} can't be empty.`]);
      return;
    }

    if (current.field === "email" && !EMAIL_RE.test(value)) {
      push(["error", "✗ That doesn't look like an email. Try again."]);
      return;
    }

    push([
      "input",
      `${current.field}: ${current.field === "message" ? value : value}`,
    ]);

    if (fixing.current || step === STEPS.length - 1) {
      fixing.current = false;
      void send();
      return;
    }

    setStep(step + 1);
    push(["system", STEPS[step + 1].question]);
  };

  const reset = () => {
    STEPS.forEach((s) => handleChange(s.field, ""));
    fixing.current = false;
    setLines([
      makeLine("hint", "# New message."),
      makeLine("system", STEPS[0].question),
    ]);
    setStep(0);
    setPhase("input");
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="overflow-hidden rounded-xl border border-border bg-(--terminal-inset) font-mono text-[13px] shadow-inner"
    >
      {/* Mini title bar */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2 text-[11px] text-muted-foreground">
        <span className="h-2 w-2 rounded-full bg-accent/70" />
        send-message.sh
        <span className="ml-auto tabular-nums">
          {phase === "input" ? `${step + 1}/${STEPS.length}` : ""}
        </span>
      </div>

      {/* Log */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        className="window-scroll max-h-64 min-h-32 space-y-1.5 overflow-auto px-4 py-3"
      >
        {lines.map((line) => (
          <p
            key={line.id}
            className={`whitespace-pre-wrap wrap-break-words leading-relaxed ${LINE_STYLE[line.kind]}`}
          >
            {line.kind === "system" && (
              <span className="mr-2 text-(--terminal-prompt)">›</span>
            )}
            {line.text}
          </p>
        ))}

        {phase === "sending" && (
          <p className="flex items-center gap-2 text-muted">
            <span className="h-3 w-1.5 animate-pulse bg-accent" />
            please wait
          </p>
        )}
      </div>

      {/* Input row */}
      {phase === "input" && (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex items-center gap-2 border-t border-border px-4 py-3"
        >
          <span className="text-(--terminal-prompt)">$</span>

          <input
            ref={inputRef}
            key={current.field}
            type={current.field === "email" ? "email" : "text"}
            autoComplete={current.field === "message" ? "off" : current.field}
            value={form[current.field]}
            onChange={(e) => handleChange(current.field, e.target.value)}
            placeholder={current.placeholder}
            maxLength={current.max}
            aria-label={current.question}
            className="min-w-0 flex-1 bg-transparent text-foreground caret-accent outline-none placeholder:text-muted-dark"
          />

          <button
            type="submit"
            aria-label="Submit answer"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted outline-none transition hover:bg-accent-soft hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
          </button>
        </form>
      )}

      {/* Retry / send another */}
      {(phase === "retry" || phase === "done") && (
        <div className="flex border-t border-border px-4 py-3">
          <button
            type="button"
            autoFocus
            onClick={phase === "retry" ? () => void send() : reset}
            className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent-soft px-3 py-1.5 text-xs text-accent outline-none transition hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {phase === "retry" ? "Try again" : "Send another"}
          </button>
        </div>
      )}
    </div>
  );
}
