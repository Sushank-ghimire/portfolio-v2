"use client";

import "./globals.css";

import { useEffect } from "react";

import {
  ErrorPage,
  errorPrimaryButton,
  errorSecondaryButton,
} from "@/components/error-page";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// Last resort: replaces the root layout when the layout itself crashes,
// so it must render its own <html> and <body>.
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        <ErrorPage
          code="500"
          title="Something went seriously wrong"
          description="The site hit an unexpected problem. Please try again in a moment."
          detail={error.digest ? `Error ID: ${error.digest}` : undefined}
        >
          <button type="button" onClick={reset} className={errorPrimaryButton}>
            Try again
          </button>

          {/* Plain <a> on purpose: forces a full reload and a clean app state. */}
          <a href="/" className={errorSecondaryButton}>
            Go home
          </a>
        </ErrorPage>
      </body>
    </html>
  );
}
