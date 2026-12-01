import type { Metadata } from "next";
import Link from "next/link";

import {
  ErrorPage,
  errorPrimaryButton,
  errorSecondaryButton,
} from "@/components/error-page";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <ErrorPage
      code="404"
      title="This page doesn't exist"
      description="The link may be broken, or the page may have been moved or removed."
    >
      <Link href="/" className={errorPrimaryButton}>
        Go home
      </Link>

      <Link href="/blog" className={errorSecondaryButton}>
        Read the blog
      </Link>
    </ErrorPage>
  );
}
