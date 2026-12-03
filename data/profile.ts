export type Profile = {
  fullName: string;
  designation: string;
  introduction: string;
  portraitSrc: string;
  resumePath: string;
  phone: string | null;
  socialLinks: {
    github: string | null;
    linkedin: string | null;
    email: string | null;
  };
};

export const profile: Profile = {
  fullName: "Sumaiya Khondoker Nabila",
  designation: "Full Stack Web Developer",
  introduction:
    "I enjoy turning ideas into responsive, user-friendly web applications through clean code and thoughtful design.",
  portraitSrc: "/images/profile.png",
  resumePath: "/resume.pdf",
  phone: "+8801516604526",
  socialLinks: {
    github: "https://github.com/sumaiyakhondoker/",
    linkedin: "https://www.linkedin.com/in/sumaiya-khondoker-nabila/",
    email: "8umaiyakhondoker@gmail.com",
  },
};
