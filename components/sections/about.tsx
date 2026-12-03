import { aboutContent } from "@/data/about";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-6 py-10 sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary">
          ABOUT ME
        </p>
        <h2
          id="about-title"
          className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
        >
          Learning, building, and solving problems
        </h2>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              My journey
            </h3>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              {aboutContent.journey.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-9">
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                What I enjoy
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {aboutContent.passion} {aboutContent.problemSolving}
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground marker:text-primary">
                {aboutContent.enjoyedWork.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground">
                Beyond programming
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {aboutContent.interests}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground">
                A little about me
              </h3>
              <p className="mt-3 text-primary">
                {aboutContent.personality.join(" · ")}
              </p>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {aboutContent.personalApproach}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
