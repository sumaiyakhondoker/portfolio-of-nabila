import Image from "next/image";
import Link from "next/link";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

const socialItems = [
  { label: "GitHub", href: profile.socialLinks.github, Icon: GitHubMark },
  { label: "LinkedIn", href: profile.socialLinks.linkedin, Icon: LinkedInMark },
];

export function Hero() {
  const nameParts = profile.fullName.split(" ");
  const lastName = nameParts.pop() ?? "";
  const firstNameLine = nameParts.join(" ");

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16"
    >
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-primary">
          HELLO, I&apos;M
        </p>
        <h1
          id="hero-title"
          className="max-w-3xl text-3xl font-semibold leading-[1.05] text-foreground sm:text-4xl lg:text-5xl"
        >
          <span className="block">{firstNameLine}</span>
          <span className="block text-primary">{lastName}</span>
        </h1>
        <p className="mt-4 text-xl font-medium text-foreground">
          {profile.designation}
        </p>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {profile.introduction}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <Button asChild size="lg">
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume PDF in a new tab"
            >
              View Resume
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/#projects">Explore Projects</Link>
          </Button>
        </div>

        <nav className="mt-8 flex items-center gap-3" aria-label="Social links">
          {socialItems.map(({ label, href, Icon }) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile (opens in a new tab)`}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon />
              </a>
            ) : (
              <span
                key={label}
                title={`${label} link not provided`}
                aria-label={`${label} link not provided`}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground/60"
              >
                <Icon />
              </span>
            ),
          )}
        </nav>
      </div>

      <div className="mx-auto w-full max-w-sm md:mx-0 md:justify-self-end">
        <div className="relative isolate aspect-square w-full">
          <div className="hero-portrait-glow" aria-hidden="true" />
          <Image
            src={profile.portraitSrc}
            alt={`Portrait of ${profile.fullName}`}
            fill
            priority
            sizes="(max-width: 768px) 80vw, 35vw"
            className="z-10 object-contain"
          />
        </div>
      </div>
    </section>
  );
}

function GitHubMark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-[18px]"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.19.93-.26 1.93-.39 2.92-.39.99 0 1.99.13 2.92.39 2.22-1.5 3.2-1.19 3.2-1.19.63 1.59.23 2.77.11 3.06.75.81 1.2 1.85 1.2 3.11 0 4.43-2.7 5.41-5.27 5.7.42.36.79 1.06.79 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-[18px]"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0h.01z" />
    </svg>
  );
}
