"use client";

import { ArrowRight } from "lucide-react";
import SectionHeading from "@/app/_components/SectionHeading";
import ExperienceCard from "@/app/_components/ExperienceCard";
import { EXPERIENCES } from "@/app/constants";

export default function ExperienceSection() {
  return (
    <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <SectionHeading title="Experience" />
      <div className="space-y-12">
        {EXPERIENCES.map((experience) => (
          <ExperienceCard key={experience.id} experience={experience} />
        ))}
      </div>
      <div className="mt-12">
        <a href="#" className="group inline-flex items-center font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300">
          View Full Resume
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" />
        </a>
      </div>
    </section>
  );
}
