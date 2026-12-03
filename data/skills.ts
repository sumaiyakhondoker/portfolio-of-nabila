export type Skill = {
  name: string;
  iconPath: string;
  iconSurface?: "light";
};

export type SkillCategory = {
  name: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML5", iconPath: "/icons/skills/html5.svg" },
      { name: "CSS3", iconPath: "/icons/skills/css3.svg" },
      { name: "JavaScript", iconPath: "/icons/skills/javascript.svg" },
      { name: "TypeScript", iconPath: "/icons/skills/typescript.svg" },
      { name: "React", iconPath: "/icons/skills/react.svg" },
      {
        name: "Next.js",
        iconPath: "/icons/skills/nextjs.svg",
        iconSurface: "light",
      },
      { name: "Redux", iconPath: "/icons/skills/redux.svg" },
      {
        name: "Zustand",
        iconPath: "/icons/skills/zustand.svg",
        iconSurface: "light",
      },
      { name: "TanStack Query", iconPath: "/icons/skills/tanstack.svg" },
      { name: "Tailwind CSS", iconPath: "/icons/skills/tailwindcss.svg" },
      { name: "DaisyUI", iconPath: "/icons/skills/daisyui.svg" },
      {
        name: "shadcn/ui",
        iconPath: "/icons/skills/shadcnui.svg",
        iconSurface: "light",
      },
    ],
  },
  {
    name: "Backend & Services",
    skills: [
      { name: "Node.js", iconPath: "/icons/skills/nodejs.svg" },
      {
        name: "Express.js",
        iconPath: "/icons/skills/express.svg",
        iconSurface: "light",
      },
      { name: "REST APIs", iconPath: "/icons/skills/rest-api.svg" },
      { name: "JWT", iconPath: "/icons/skills/jwt.svg" },
      {
        name: "Socket.IO",
        iconPath: "/icons/skills/socketio.svg",
        iconSurface: "light",
      },
      { name: "Firebase", iconPath: "/icons/skills/firebase.svg" },
    ],
  },
  {
    name: "Database & ORM",
    skills: [
      { name: "MongoDB", iconPath: "/icons/skills/mongodb.svg" },
      {
        name: "PostgreSQL",
        iconPath: "/icons/skills/postgresql.svg",
        iconSurface: "light",
      },
      {
        name: "Prisma",
        iconPath: "/icons/skills/prisma.svg",
        iconSurface: "light",
      },
    ],
  },
  {
    name: "Programming Languages",
    skills: [
      { name: "Python", iconPath: "/icons/skills/python.svg" },
      { name: "Java", iconPath: "/icons/skills/java.svg" },
    ],
  },
  {
    name: "Tools & Deployment",
    skills: [
      { name: "Git", iconPath: "/icons/skills/git.svg" },
      {
        name: "GitHub",
        iconPath: "/icons/skills/github.svg",
        iconSurface: "light",
      },
      { name: "Postman", iconPath: "/icons/skills/postman.svg" },
      {
        name: "Vercel",
        iconPath: "/icons/skills/vercel.svg",
        iconSurface: "light",
      },
    ],
  },
];
