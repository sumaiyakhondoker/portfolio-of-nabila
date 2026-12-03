import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="px-6 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary">
          PROJECTS
        </p>
        <h2
          id="projects-title"
          className="mt-3 text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
        >
          Selected work
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          A few projects I have built while learning and exploring full-stack
          development.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              aria-labelledby={`project-${project.slug}-title`}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-card/60"
            >
              <div className="relative aspect-video bg-muted">
                <Image
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3
                  id={`project-${project.slug}-title`}
                  className="text-xl font-semibold text-foreground"
                >
                  {project.name}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {project.shortDescription}
                </p>

                <ul
                  aria-label={`${project.name} key technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.technologies.slice(0, 5).map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full bg-muted px-3 py-1 text-xs text-foreground"
                    >
                      {technology}
                    </li>
                  ))}
                  {project.technologies.length > 5 && (
                    <li className="rounded-full px-3 py-1 text-xs text-muted-foreground">
                      +{project.technologies.length - 5} more
                    </li>
                  )}
                </ul>

                <div className="mt-auto pt-6">
                  <Button asChild className="w-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`View details for ${project.name}`}
                    >
                      View Details
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
