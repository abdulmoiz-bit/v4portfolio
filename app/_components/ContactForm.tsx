"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-6 backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-slate-200">
              Name
            </label>
            <input
              required
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              className="w-full rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 transition-all focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-slate-200">
              Email
            </label>
            <input
              required
              type="email"
              id="email"
              name="email"
              placeholder="john@example.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 transition-all focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-slate-200">
            Message
          </label>
          <textarea
            required
            id="message"
            name="message"
            rows={4}
            placeholder="Your message here..."
            className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 transition-all focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
          ></textarea>
        </div>
        <button
          disabled={status === "submitting"}
          type="submit"
          className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-teal-400 px-8 py-3 font-bold text-teal-950 transition-all hover:bg-teal-300 disabled:opacity-50"
        >
          <span className="relative flex items-center gap-2">
            {status === "submitting" ? "Sending..." : status === "success" ? "Sent!" : "Send Message"}
            {status === "idle" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
          </span>
        </button>
        {status === "success" && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-medium text-teal-400">
            Thanks for reaching out! I&apos;ll get back to you soon.
          </motion.p>
        )}
      </form>
    </div>
  );
}
