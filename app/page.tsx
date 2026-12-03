import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <main className="flex-1">
      <div
        id="home"
        className="flex min-h-svh items-center px-6 pb-16 pt-28 sm:px-8 sm:pt-32"
      >
        <Hero />
      </div>
      <About />
      <Skills />
      <Education />
    </main>
  );
}
