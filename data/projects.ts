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
      "GridLine is a full-stack electricity management platform connecting administrators, customers, and technicians through dedicated role-based dashboards. It supports distribution infrastructure management, load shedding schedules, outage reporting, repair tracking, electricity billing, and Stripe test-mode payments.",
    screenshot: "/images/projects/gridline.webp",
    screenshotAlt: "GridLine electricity management platform screenshot",
    mainFeatures: [
      "Role-based dashboards for administrators, customers, and technicians",
      "Electricity distribution infrastructure management",
      "Load shedding schedules",
      "Outage reporting and repair tracking",
      "Electricity billing with Stripe test-mode payments",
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
    liveUrl: "https://load-shedding-frontend-assignment-7.vercel.app/",
    frontendRepositoryUrl:
      "https://github.com/sumaiyakhondoker/Load-shedding-and-power-management-frontend",
    challenges: [
      "Synchronizing Stripe payment verification with electricity bill status in the database.",
    ],
    futureImprovements: [
      "Real-time outage and restoration notifications",
      "Interactive electricity distribution maps",
      "Advanced electricity consumption analytics",
      "Improved payment reconciliation",
    ],
  },
  {
    slug: "rentnest",
    name: "RentNest",
    shortDescription:
      "A full-stack rental platform for tenants, landlords, and administrators.",
    detailedDescription:
      "RentNest connects tenants and landlords through a full-stack rental property management platform. Tenants can discover properties, submit rental requests, make payments, and leave rental reviews. Landlords manage listings and rental applications, while administrators oversee platform activities.",
    screenshot: "/images/projects/rentnest.webp",
    screenshotAlt: "RentNest rental platform screenshot",
    mainFeatures: [
      "Property search, filtering, and discovery",
      "Role-based dashboards",
      "Property listing management",
      "Rental request approval and rejection",
      "Stripe payment integration",
      "User management and rental reviews",
    ],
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
    liveUrl: "https://rent-nest-frontend-nine.vercel.app/",
    frontendRepositoryUrl:
      "https://github.com/sumaiyakhondoker/RentNest-Frontend",
    challenges: [
      "Implementing JWT-based authentication and managing role-based access for tenants, landlords, and administrators.",
      "Coordinating the rental request, approval, and payment workflow while maintaining consistent data between the frontend and backend.",
    ],
    futureImprovements: [
      "Direct messaging between tenants and landlords",
      "Map-based property search",
      "Favourite properties and saved searches",
      "Rental request notifications",
    ],
  },
  {
    slug: "dragon-news",
    name: "The Dragon News",
    shortDescription:
      "A React news portal with article categories, article details, and Firebase authentication with social sign-in.",
    detailedDescription:
      "A React-based news portal that allows users to browse categorized news articles, read article details, and authenticate through Firebase. This project represents an earlier stage of my frontend development journey.",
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
    liveUrl: "https://react-dragon-news-practi-99778.web.app/",
    frontendRepositoryUrl:
      "https://github.com/sumaiyakhondoker/react-dragon-news-auth-practice-project",
    challenges: [
      "Integrating Firebase authentication with React Router, managing authentication state, and protecting private routes.",
      "Ensuring a smooth login and registration experience while maintaining a responsive news layout.",
    ],
    futureImprovements: [
      "Integration with a live news API",
      "Advanced article search and filtering",
      "Bookmarking and saved articles",
      "Improved accessibility and responsive design",
    ],
  },
];
