"use client";

import SectionHeading from "@/app/_components/SectionHeading";
import { SKILLS } from "@/app/constants";

export default function SkillsSection() {
  return (
    <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <SectionHeading title="Skills" />
      <div className="flex flex-wrap gap-3">
        {SKILLS.map((skill) => (
          <span key={skill} className="rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-xs font-medium text-teal-300">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
