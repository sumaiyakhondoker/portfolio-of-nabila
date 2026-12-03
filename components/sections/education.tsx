import { educationEntries } from "@/data/education";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="px-6 py-10 sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary">
          EDUCATION
        </p>
        <h2
          id="education-title"
          className="mt-3 text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
        >
          My academic background
        </h2>

        <ol className="mt-10 space-y-8">
          {educationEntries.map((entry) => (
            <li
              key={`${entry.institution}-${entry.duration}`}
              className="border-l border-primary/50 pl-6 sm:pl-8"
            >
              <p className="text-sm font-medium text-primary">
                {entry.duration} <span aria-hidden="true">·</span> {entry.status}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
                {entry.degree}
              </h3>
              <p className="mt-1 text-lg text-muted-foreground">
                {entry.institution}
              </p>
              <p className="mt-3 text-muted-foreground">
                Subject: {entry.subject}
              </p>
              <p className="mt-1 text-muted-foreground">
                CGPA: {entry.cgpa}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
