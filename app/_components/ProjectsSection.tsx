"use client";

import { ArrowRight } from "lucide-react";
import SectionHeading from "@/app/_components/SectionHeading";
import ProjectCard from "@/app/_components/ProjectCard";
import { PROJECTS } from "@/app/constants";

type ProjectsSectionProps = {
  onShowArchive: () => void;
};

export default function ProjectsSection({ onShowArchive }: ProjectsSectionProps) {
  return (
    <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <SectionHeading title="Projects" />
      <div className="space-y-12">
        {PROJECTS.slice(0, 2).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="mt-12">
        <button
          onClick={onShowArchive}
          className="group inline-flex cursor-pointer items-center font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300"
        >
          View Full Project Archive
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" />
        </button>
      </div>
    </section>
  );
}
