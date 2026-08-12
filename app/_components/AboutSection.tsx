"use client";

import SectionHeading from "@/app/_components/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <SectionHeading title="About" />
      <div className="space-y-4 text-slate-400">
        <p>
          I am a <span className="font-medium text-slate-200">front-end developer</span> who helps to develop websites and
          web apps for businesses. I have over 2 years of experience in building websites and web apps. In this fast-paced
          digital world, where user experience is paramount, I am passionate about crafting visually appealing and user-friendly
          web applications with a solid foundation in <span className="font-medium text-slate-200">HTML, CSS with preprocessors like Sass</span> and frameworks like{" "}
          <span className="font-medium text-slate-200">Tailwind</span>, and{" "}
          <span className="font-medium text-slate-200">JavaScript, TypeScript</span> with the modern library{" "}
          <span className="font-medium text-slate-200">React JS, Next JS</span>.
        </p>
        <p>
          I bring creativity, problem-solving skills, and strong attention to detail to every project detail I undertake.
          Whether it&apos;s translating complex designs into pixel-perfect code or optimizing performance for a seamless user
          experience, I thrive on the challenges of modern web development.
        </p>
      </div>
    </section>
  );
}
