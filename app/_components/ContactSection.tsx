"use client";

import SectionHeading from "@/app/_components/SectionHeading";
import ContactForm from "@/app/_components/ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 lg:scroll-mt-24">
      <SectionHeading title="Contact" />
      <ContactForm />
    </section>
  );
}
