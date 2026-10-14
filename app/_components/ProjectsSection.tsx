"use client";

//import { ArrowRight } from "lucide-react";
import SectionHeading from "@/app/_components/SectionHeading";
import ProjectCard from "@/app/_components/ProjectCard";
import { PROJECTS } from "@/app/constants";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type ProjectsSectionProps = {
  onShowArchive: () => void;
};
export default function ProjectsSection({
  onShowArchive,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <SectionHeading title="Projects" />
      <div className="space-y-12">
        {PROJECTS.slice(0, 2).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-12">
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative grid gap-4 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:opacity-100 lg:group-hover/list:opacity-50"
          >
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

            <div className="z-10 sm:col-span-6">
              <h3 className="font-medium leading-snug text-slate-200">
                <div>
                  <a className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300">
                    <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                    <span>
                      Twitter Microservice Backend
                      </span>
                  </a>
                </div>
              </h3>
              <p className="mt-2 text-sm leading-normal text-slate-400">
                Scalable backend architecture for a social-media platform using
                independently deployable Node.js services, API Gateway routing,
                authentication, distributed databases, caching, and event-driven
                infrastructure.
              </p>
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label="Technologies used"
              >
                <li>
                  <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                    <div>Nodejs</div>
                    <div>Reactjs</div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="mt-6">
              <button
                onClick={onShowArchive}
                className="group inline-flex cursor-pointer items-center font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300"
              >
                View Case Study
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
