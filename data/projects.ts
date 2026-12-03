export type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  detailedDescription: string | null;
  screenshot: string;
  screenshotAlt: string;
  mainFeatures: string[] | null;
  technologies: string[];
  liveUrl: string | null;
  frontendRepositoryUrl: string | null;
  challenges: string[] | null;
  futureImprovements: string[] | null;
};

export type ProjectTechnologyIcon = {
  path: string | null;
  lightSurface?: boolean;
};

export const projectTechnologyIcons: Record<string, ProjectTechnologyIcon> = {
  "Next.js": { path: "/icons/skills/nextjs.svg", lightSurface: true },
  React: { path: "/icons/skills/react.svg" },
  TypeScript: { path: "/icons/skills/typescript.svg" },
  "Tailwind CSS": { path: "/icons/skills/tailwindcss.svg" },
  "shadcn/ui": { path: "/icons/skills/shadcnui.svg", lightSurface: true },
  "Base UI": { path: "/icons/projects/base-ui.svg" },
  "TanStack Query": { path: "/icons/skills/tanstack.svg" },
  Zustand: { path: "/icons/skills/zustand.svg", lightSurface: true },
  "React Hook Form": { path: "/icons/projects/react-hook-form.svg" },
  Zod: { path: "/icons/projects/zod.svg" },
  "Node.js": { path: "/icons/skills/nodejs.svg" },
  Express: { path: "/icons/skills/express.svg", lightSurface: true },
  PostgreSQL: { path: "/icons/skills/postgresql.svg", lightSurface: true },
  Prisma: { path: "/icons/skills/prisma.svg", lightSurface: true },
  JWT: { path: "/icons/skills/jwt.svg" },
  Stripe: { path: "/icons/projects/stripe.svg" },
  Vercel: { path: "/icons/skills/vercel.svg", lightSurface: true },
  "Radix UI": { path: "/icons/projects/radix-ui.svg", lightSurface: true },
  JavaScript: { path: "/icons/skills/javascript.svg" },
  "React Router": { path: "/icons/projects/react-router.svg" },
  DaisyUI: { path: "/icons/skills/daisyui.svg" },
  "Firebase Authentication": { path: "/icons/skills/firebase.svg" },
  "Firebase Hosting": { path: "/icons/skills/firebase.svg" },
  Vite: { path: "/icons/projects/vite.svg" },
  "React Icons": { path: null },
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
    mainFeatures: [
      "Role-specific dashboards",
      "Load-shedding schedules",
      "Outage reports and repair tracking",
      "Bill generation with Stripe Checkout in test mode",
    ],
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
    detailedDescription:
      "A full-stack rental platform for tenants, landlords, and administrators.",
    screenshot: "/images/projects/rentnest.webp",
    screenshotAlt: "RentNest rental platform screenshot",
    mainFeatures: null,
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
    mainFeatures: [
      "Browse news by category",
      "Read individual article details",
      "Firebase authentication with social sign-in",
    ],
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
