export type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  detailedDescription: string | null;
  screenshot: string;
  screenshotAlt: string;
  technologies: string[];
  liveUrl: string | null;
  frontendRepositoryUrl: string | null;
  challenges: string[] | null;
  futureImprovements: string[] | null;
};

export const projects: Project[] = [
  {
    slug: "gridline",
    name: "GridLine",
    shortDescription:
      "A full-stack electricity management platform with role-based dashboards, outage reporting, load-shedding schedules, and billing.",
    detailedDescription:
      "GridLine supports role-specific dashboards, load-shedding schedules, outage reports and repairs, bill generation, and Stripe Checkout in test mode.",
    screenshot: "/images/projects/gridline.webp",
    screenshotAlt: "GridLine electricity management platform screenshot",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Base UI",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Stripe",
      "Vercel",
    ],
    liveUrl: null,
    frontendRepositoryUrl: null,
    challenges: null,
    futureImprovements: null,
  },
  {
    slug: "rentnest",
    name: "RentNest",
    shortDescription:
      "A full-stack rental platform for tenants, landlords, and administrators.",
    detailedDescription: null,
    screenshot: "/images/projects/rentnest.webp",
    screenshotAlt: "RentNest rental platform screenshot",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "React Hook Form",
      "Zod",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Stripe",
      "Vercel",
    ],
    liveUrl: null,
    frontendRepositoryUrl: null,
    challenges: null,
    futureImprovements: null,
  },
  {
    slug: "dragon-news",
    name: "The Dragon News",
    shortDescription:
      "A React news portal with article categories, article details, and Firebase authentication with social sign-in.",
    detailedDescription:
      "The Dragon News is a React news portal featuring categorized articles, article detail pages, and Firebase authentication with social sign-in.",
    screenshot: "/images/projects/dragon-news.webp",
    screenshotAlt: "The Dragon News news portal screenshot",
    technologies: [
      "React",
      "JavaScript",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase Authentication",
      "Firebase Hosting",
      "Vite",
      "React Icons",
    ],
    liveUrl: null,
    frontendRepositoryUrl: null,
    challenges: null,
    futureImprovements: null,
  },
];
