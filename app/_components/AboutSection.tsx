"use client";

import SectionHeading from "@/app/_components/SectionHeading";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <SectionHeading title="About" />
      <div className="space-y-4 text-slate-400">
        <p>
          I am a{" "}
          <span className="font-medium text-slate-200">
            front-end developer
          </span>{" "}
          who helps to develop websites and web apps for businesses. I have over
          2 years of experience in building websites and web apps. In this
          fast-paced digital world, where user experience is paramount, I am
          passionate about crafting visually appealing and user-friendly web
          applications with a solid foundation in{" "}
          <span className="font-medium text-slate-200">
            HTML, CSS with preprocessors like Sass
          </span>{" "}
          and frameworks like{" "}
          <span className="font-medium text-slate-200">Tailwind</span>, and{" "}
          <span className="font-medium text-slate-200">
            JavaScript, TypeScript
          </span>{" "}
          with the modern library{" "}
          <span className="font-medium text-slate-200">React JS, Next JS</span>.
        </p>
        <p>
          I bring creativity, problem-solving skills, and strong attention to
          detail to every project detail I undertake. Whether it&apos;s
          translating complex designs into pixel-perfect code or optimizing
          performance for a seamless user experience, I thrive on the challenges
          of modern web development.
        </p>
        <p>
          I’m a full-stack developer with 3 years of experience in the
          MERN/postgre/cassandra/neo4j stack building microservice with gRPC,
          scalable, web applications with proper system design considering
          functional and non-functional requirements. And also contributing to
          big/complex open-source projects. I am also familiar with DevOps,
          understanding how the whole CI/CD pipeline works. I also used Docker,
          Kubernetes, cloud EC2 and S3 machines in my projects. Beyond
          full-stack development, I’ve shaken my head in the world of AI,
          understanding how core ML/DL algorithms and architectures like
          Decision Trees, CNNs, RNNs, and Transformers work under the hood then
          turn into code with the help of Scikit-learn and Pytorch, trained
          opensource models on custom data, create AI Agents without no-code and
          low-code. Last but not least, I do Maths.
        </p>
      </div>
    </section>
  );
}
