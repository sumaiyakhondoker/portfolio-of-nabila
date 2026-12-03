"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  function getLinkClassName(id: string) {
    const isActive = pathname === "/" && activeSection === id;
    return [
      "rounded-full px-3 py-2 text-sm transition-colors",
      isActive
        ? "bg-primary/10 text-primary"
        : "text-foreground/80 hover:bg-muted hover:text-primary",
    ].join(" ");
  }

  return (
    <header className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 items-center justify-between rounded-full border border-border/80 bg-background/80 px-4 py-2 shadow-lg shadow-black/20 backdrop-blur-xl md:top-5 md:w-fit md:gap-6 md:px-5">
      <Link
        href="/#home"
        className="rounded-full px-2 py-2 text-sm font-semibold tracking-[0.18em] text-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Sumaiya, home"
      >
        SUMAIYA
      </Link>

      <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
        {navigationItems.map((item) => (
          <Link
            key={item.id}
            href={`/#${item.id}`}
            className={getLinkClassName(item.id)}
            aria-current={
              pathname === "/" && activeSection === item.id ? "location" : undefined
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="text-foreground md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="border-border bg-background/95 pt-14 backdrop-blur-xl"
        >
          <SheetHeader>
            <SheetTitle className="tracking-[0.18em]">NAVIGATION</SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2 px-4">
            {navigationItems.map((item) => (
              <SheetClose asChild key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  className={getLinkClassName(item.id)}
                  aria-current={
                    pathname === "/" && activeSection === item.id
                      ? "location"
                      : undefined
                  }
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
