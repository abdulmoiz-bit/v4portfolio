"use client";

import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/app/constants";

type ArchiveViewProps = {
  onBack: () => void;
};

export default function ArchiveView({ onBack }: ArchiveViewProps) {
  return (
    <div className="relative min-h-screen bg-slate-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="mx-auto max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-20"
      >
        <button
          onClick={onBack}
          className="group mb-8 inline-flex items-center font-semibold leading-tight text-teal-300 transition-colors hover:text-teal-200"
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-2" />
          Back to Portfolio
        </button>

        <h1 className="mb-12 text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">All Projects</h1>

        <div className="grid gap-12">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group relative grid gap-4 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4">
              <div className="z-10 sm:col-span-2">
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="z-10 sm:col-span-6">
                <h3 className="text-xl font-medium leading-snug text-slate-200">{project.title}</h3>
                <p className="mt-2 text-slate-400">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
