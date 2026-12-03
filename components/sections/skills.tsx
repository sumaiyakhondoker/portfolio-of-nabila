import Image from "next/image";

import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="px-6 py-10 sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary">
          SKILLS
        </p>
        <h2
          id="skills-title"
          className="mt-3 text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
        >
          Technologies I have learned
        </h2>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
          {skillCategories.map((category) => (
            <section
              key={category.name}
              aria-labelledby={`skills-${category.name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")}`}
            >
              <h3
                id={`skills-${category.name
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`}
                className="text-xl font-semibold text-foreground"
              >
                {category.name}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg px-3 py-4 text-center transition-colors hover:bg-card/70"
                  >
                    <span
                      className={`flex size-10 items-center justify-center ${
                        skill.iconSurface === "light"
                          ? "rounded-full bg-foreground p-1"
                          : ""
                      }`}
                    >
                      <Image
                        src={skill.iconPath}
                        alt=""
                        width={40}
                        height={40}
                        className="size-full object-contain"
                      />
                    </span>
                    <span className="text-sm text-foreground">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
