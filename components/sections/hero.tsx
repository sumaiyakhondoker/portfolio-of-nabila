import Image from "next/image";
import Link from "next/link";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { GitHubMark, LinkedInMark } from "@/components/ui/social-marks";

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
