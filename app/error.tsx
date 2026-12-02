"use client";

import Link from "next/link";
import { useEffect } from "react";

import {
  ErrorPage,
  errorPrimaryButton,
  errorSecondaryButton,
} from "@/components/error-page";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// Catches errors thrown while rendering any route under the root layout.
export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorPage
      code="500"
      title="Something went wrong"
      description="An unexpected error occurred while loading this page. You can try again, or head back home."
      detail={error.digest ? `Error ID: ${error.digest}` : undefined}
    >
      <button type="button" onClick={reset} className={errorPrimaryButton}>
        Try again
      </button>

      <Link href="/" className={errorSecondaryButton}>
        Go home
      </Link>
    </ErrorPage>
  );
}
