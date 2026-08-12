"use client";

import { useEffect, useState } from "react";
import AboutSection from "@/app/_components/AboutSection";
import ArchiveView from "@/app/_components/ArchiveView";
import ContactSection from "@/app/_components/ContactSection";
import ExperienceSection from "@/app/_components/ExperienceSection";
import ProjectsSection from "@/app/_components/ProjectsSection";
import Sidebar from "@/app/_components/Sidebar";
import SkillsSection from "@/app/_components/SkillsSection";

const sections = ["about", "skills", "projects", "experience", "contact"];

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [showArchive, setShowArchive] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const viewportBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 8) {
        setActiveSection("contact");
        return;
      }

      const scrollPosition = window.scrollY + 200;
      let nextActiveSection = sections[0];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (!element) continue;
        if (scrollPosition >= element.offsetTop) {
          nextActiveSection = section;
        }
      }

      setActiveSection(nextActiveSection);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (!element) return;
    window.scrollTo({
      top: element.offsetTop - 100,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (showArchive) window.scrollTo(0, 0);
  }, [showArchive]);

  if (showArchive) {
    return <ArchiveView onBack={() => setShowArchive(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-slate-900 selection:bg-teal-300/30 selection:text-teal-300">
      <div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
        }}
      />

      <div className="mx-auto max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Sidebar sections={sections} activeSection={activeSection} scrollToSection={scrollToSection} />

          <main className="group/list pt-24 lg:w-1/2 lg:py-24">
            <AboutSection />
            <SkillsSection />
            <ProjectsSection onShowArchive={() => setShowArchive(true)} />
            <ExperienceSection />
            <ContactSection />
          </main>
        </div>
      </div>
    </div>
  );
}
