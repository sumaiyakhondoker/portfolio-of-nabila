import { Mail, Phone } from "lucide-react";

import { GitHubMark, LinkedInMark } from "@/components/ui/social-marks";
import { profile } from "@/data/profile";

export function Contact() {
  const email = profile.socialLinks.email;
  const phone = profile.phone;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-6 py-10 sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary">
          CONTACT
        </p>
        <h2
          id="contact-title"
          className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
        >
          Let&apos;s connect
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          I&apos;d be happy to connect about job opportunities or collaborations.
          Feel free to get in touch.
        </p>

        <ul className="mt-8 grid gap-2 sm:grid-cols-2 sm:gap-x-8">
          {email && (
            <li>
              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-4 rounded-lg px-4 py-4 transition-colors hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary"
                />
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">Email</span>
                  <span className="break-all text-sm text-muted-foreground group-hover:text-primary">
                    {email}
                  </span>
                </span>
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a
                href={`tel:${phone}`}
                className="group flex items-center gap-4 rounded-lg px-4 py-4 transition-colors hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Phone
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary"
                />
                <span>
                  <span className="block font-medium text-foreground">
                    Phone
                  </span>
                  <span className="text-sm text-muted-foreground group-hover:text-primary">
                    {phone}
                  </span>
                </span>
              </a>
            </li>
          )}
          {profile.socialLinks.github && (
            <li>
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="group flex items-center gap-4 rounded-lg px-4 py-4 transition-colors hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <GitHubMark className="size-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium text-foreground">
                    GitHub
                  </span>
                  <span className="text-sm text-muted-foreground group-hover:text-primary">
                    View my profile
                  </span>
                </span>
              </a>
            </li>
          )}
          {profile.socialLinks.linkedin && (
            <li>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="group flex items-center gap-4 rounded-lg px-4 py-4 transition-colors hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LinkedInMark className="size-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium text-foreground">
                    LinkedIn
                  </span>
                  <span className="text-sm text-muted-foreground group-hover:text-primary">
                    View my profile
                  </span>
                </span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
