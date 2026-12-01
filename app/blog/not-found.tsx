import type { Metadata } from "next";
import Link from "next/link";

import {
  ErrorPage,
  errorPrimaryButton,
  errorSecondaryButton,
} from "@/components/error-page";

export const metadata: Metadata = {
  title: "Article not found",
};

export default function BlogNotFound() {
  return (
    <ErrorPage
      code="404"
      title="Article not found"
      description="This article doesn't exist, or it hasn't been published yet."
    >
      <Link href="/blog" className={errorPrimaryButton}>
        All articles
      </Link>

      <Link href="/blog/tags" className={errorSecondaryButton}>
        Browse tags
      </Link>
    </ErrorPage>
  );
}
