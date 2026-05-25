"use client";
import { MapPin, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SITE_CONFIG } from "@/lib/constants";

const STATS = [
  { value: "3+",   label: "Years Building"   },
  { value: "15+",  label: "Projects Shipped" },
  { value: "10+",  label: "Happy Clients"    },
  { value: "500+", label: "GitHub Commits"   },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-[#050a12]">
      <div className="section-container">
        <SectionHeader
          label="About Me"
          title="A bit about me"
          description="Full-stack engineer with a product mindset — focused on quality, speed, and user experience."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Hey, I&apos;m{" "}
              <span className="font-semibold text-zinc-900 dark:text-white">Ritik Hooda</span>,
              a full-stack developer based in{" "}
              <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-medium">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {SITE_CONFIG.location}
              </span>.{" "}
              I build high-quality web applications at the intersection of solid engineering
              and thoughtful design.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Currently at{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-300">QRyde</span>{" "}
              building real-time dispatch systems and workforce management platforms. I care
              about clean code, fast UIs, and getting things shipped.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Have something interesting?{" "}
              <span className="text-sky-600 dark:text-sky-400 font-medium">Let&apos;s build it together.</span>
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors shadow-sm"
              >
                Work With Me
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-sky-400/50 hover:text-sky-600 dark:hover:text-sky-400 transition-all"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-6 rounded-xl border border-slate-200 dark:border-[#1e2839] bg-white dark:bg-[#0d1117] cursor-default select-none text-center"
              >
                <div className="text-4xl font-black text-sky-500 dark:text-sky-400 mb-1 tabular-nums leading-none">
                  {value}
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
