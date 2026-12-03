import { ArrowUp } from "lucide-react";
import Link from "next/link";

import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-border/60 px-6 py-6 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted-foreground">
          © {currentYear} {profile.fullName}
        </p>
        <Link
          href="/#top"
          className="inline-flex items-center gap-2 rounded-md text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Back to Top
          <ArrowUp aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </footer>
  );
}
