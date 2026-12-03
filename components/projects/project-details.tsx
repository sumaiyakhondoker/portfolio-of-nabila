import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  projectTechnologyIcons,
  type Project,
} from "@/data/projects";

type ProjectDetailsProps = {
  project: Project;
};

type DetailsListProps = {
  items: string[] | null;
  unavailableMessage: string;
};

function DetailsList({ items, unavailableMessage }: DetailsListProps) {
  if (!items || items.length === 0) {
    return <p className="text-muted-foreground">{unavailableMessage}</p>;
  }

  return (
    <ul className="list-inside list-disc space-y-3 text-muted-foreground marker:text-primary">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function getTechnologyInitials(name: string) {
  return name
    .split(/[\s/]+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <main className="flex-1 px-6 pb-24 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/#projects">
            <ArrowLeft aria-hidden="true" />
            Back to Projects
          </Link>
        </Button>

        <header className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary">
            PROJECT DETAILS
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.detailedDescription ?? project.shortDescription}
          </p>
        </header>

        <div className="relative mt-10 aspect-video overflow-hidden rounded-xl border border-border/70 bg-card">
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt}
            fill
            priority
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="object-contain"
          />
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          {project.liveUrl ? (
            <Button asChild>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} live website in a new tab`}
              >
                Live Website
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : (
            <Button disabled aria-label={`Live website unavailable for ${project.name}`}>
              Live Website unavailable
            </Button>
          )}

          {project.frontendRepositoryUrl ? (
            <Button asChild variant="outline">
              <a
                href={project.frontendRepositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} frontend repository in a new tab`}
              >
                Frontend GitHub Repository
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : (
            <Button
              disabled
              variant="outline"
              aria-label={`Frontend repository unavailable for ${project.name}`}
            >
              Frontend Repository unavailable
            </Button>
          )}
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div className="space-y-12">
            <section aria-labelledby="project-features-title">
              <h2
                id="project-features-title"
                className="mb-5 text-2xl font-semibold text-foreground"
              >
                Main features
              </h2>
              <DetailsList
                items={project.mainFeatures}
                unavailableMessage="Feature details are not available in the current project data."
              />
            </section>

            <section aria-labelledby="project-challenges-title">
              <h2
                id="project-challenges-title"
                className="mb-5 text-2xl font-semibold text-foreground"
              >
                Development challenges
              </h2>
              <DetailsList
                items={project.challenges}
                unavailableMessage="Challenge details are unknown and have not been confirmed."
              />
            </section>

            <section aria-labelledby="project-improvements-title">
              <h2
                id="project-improvements-title"
                className="mb-5 text-2xl font-semibold text-foreground"
              >
                Future improvements
              </h2>
              <DetailsList
                items={project.futureImprovements}
                unavailableMessage="Future improvement details are not available in the current project data."
              />
            </section>
          </div>

          <section aria-labelledby="project-technologies-title">
            <h2
              id="project-technologies-title"
              className="mb-5 text-2xl font-semibold text-foreground"
            >
              Technology stack
            </h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-2">
              {project.technologies.map((technology) => {
                const icon = projectTechnologyIcons[technology] ?? {
                  path: null,
                };

                return (
                  <li
                    key={technology}
                    className="flex min-h-20 items-center gap-3 rounded-lg bg-card/70 p-3"
                  >
                    {icon.path ? (
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                          icon.lightSurface ? "bg-foreground p-1" : ""
                        }`}
                      >
                        <Image
                          src={icon.path}
                          alt=""
                          width={40}
                          height={40}
                          className="size-full object-contain"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
                      >
                        {getTechnologyInitials(technology)}
                      </span>
                    )}
                    <span className="text-sm text-foreground">{technology}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <div className="mt-16">
          <Button asChild variant="outline">
            <Link href="/#projects">
              <ArrowLeft aria-hidden="true" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
