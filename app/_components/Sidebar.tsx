"use client";

import { Github, Linkedin, Twitter } from "lucide-react";
import { cn } from "@/app/lib/utils";

type SidebarProps = {
  sections: string[];
  activeSection: string;
  scrollToSection: (id: string) => void;
};

export default function Sidebar({
  sections,
  activeSection,
  scrollToSection,
}: SidebarProps) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">Abdul Moiz Rashid</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Front End Engineer
        </h2>
        <p className="mt-4 max-w-xs leading-normal text-slate-400">
          I build digital experiences that are functional, accessible, and beautiful.
        </p>

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            {sections.map((section) => (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(section)}
                  className={cn("nav-link group cursor-pointer", activeSection === section && "active")}
                >
                  <span className="nav-link-line"></span>
                  <span className="nav-link-text">{section}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
        <li>
          <a href="#" className="text-slate-400 transition-colors hover:text-slate-200">
            <Twitter size={24} />
          </a>
        </li>
        <li>
          <a href="#" className="text-slate-400 transition-colors hover:text-slate-200">
            <Linkedin size={24} />
          </a>
        </li>
        <li>
          <a href="#" className="text-slate-400 transition-colors hover:text-slate-200">
            <Github size={24} />
          </a>
        </li>
      </ul>
    </header>
  );
}
