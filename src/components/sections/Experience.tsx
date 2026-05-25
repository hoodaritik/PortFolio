"use client";
import { Briefcase, GraduationCap, Laptop } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EXPERIENCES } from "@/lib/data";
import type { Experience } from "@/types";
import { cn } from "@/lib/utils";

type TypeStyle = {
  icon:       typeof Briefcase;
  label:      string;
  labelColor: string;
  nodeBg:     string;
  cardBorder: string;
  accentBar:  string;
  badge:      string;
  dot:        string;
};

const TYPE_STYLE: Record<Experience["type"], TypeStyle> = {
  work: {
    icon:       Briefcase,
    label:      "Work",
    labelColor: "text-sky-600 dark:text-sky-400",
    nodeBg:     "bg-sky-600",
    cardBorder: "border-sky-200 dark:border-sky-900/40",
    accentBar:  "bg-sky-600",
    badge:      "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-500/20",
    dot:        "bg-sky-500",
  },
  freelance: {
    icon:       Laptop,
    label:      "Freelance",
    labelColor: "text-violet-600 dark:text-violet-400",
    nodeBg:     "bg-violet-600",
    cardBorder: "border-violet-200 dark:border-violet-900/40",
    accentBar:  "bg-violet-600",
    badge:      "bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/20",
    dot:        "bg-violet-500",
  },
  education: {
    icon:       GraduationCap,
    label:      "Education",
    labelColor: "text-cyan-600 dark:text-cyan-400",
    nodeBg:     "bg-cyan-600",
    cardBorder: "border-cyan-200 dark:border-cyan-900/40",
    accentBar:  "bg-cyan-600",
    badge:      "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/20",
    dot:        "bg-cyan-500",
  },
};

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-white dark:bg-[#030712]">
      {/* Header — full-width centered */}
      <div className="section-container">
        <SectionHeader
          label="Experience"
          title="My Journey"
          
          align="center"
        />
      </div>

      {/* Timeline — narrower container */}
      <div className="section-container max-w-3xl">
        <div className="relative">
          {/* Vertical line — centered on the 48px node (left: 23px) */}
          <div
            className="absolute top-0 bottom-0 w-px bg-linear-to-b from-slate-200 via-slate-200 to-transparent dark:from-[#1e2839] dark:via-[#1e2839] dark:to-transparent"
            style={{ left: 23 }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => {
              const s    = TYPE_STYLE[exp.type];
              const Icon = s.icon;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="relative flex gap-5 items-start"
                >
                  {/* Node */}
                  <div
                    className={cn(
                      "relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                      "ring-4 ring-white dark:ring-[#030712]",
                      s.nodeBg
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Card */}
                  <motion.article
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      "flex-1 min-w-0 rounded-xl border overflow-hidden",
                      "bg-slate-50 dark:bg-[#0d1117]",
                      "shadow-sm hover:shadow-md dark:hover:shadow-none transition-shadow duration-200",
                      s.cardBorder
                    )}
                  >
                    {/* Accent bar */}
                    <div className={cn("h-0.5 w-full", s.accentBar)} aria-hidden="true" />

                    <div className="p-5 sm:p-6">
                      {/* Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <h3 className="font-semibold text-[15px] text-zinc-900 dark:text-white leading-snug">
                            {exp.role}
                          </h3>
                          <p className={cn("text-sm font-medium mt-0.5", s.labelColor)}>
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className={cn(
                            "text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border",
                            s.badge
                          )}>
                            {s.label}
                          </span>
                          <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-0.5 rounded-full tabular-nums whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-slate-100 dark:border-[#1e2839] mb-4" />

                      {/* Description */}
                      <ul className="space-y-2.5 mb-4">
                        {exp.description.map((point, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            <span className={cn("w-1.5 h-1.5 rounded-full shrink-0 mt-[0.4rem]", s.dot)} aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skills.map(skill => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 text-[11px] font-medium rounded border border-slate-200 dark:border-[#1e2839] text-slate-500 dark:text-slate-400 bg-white dark:bg-[#030712]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
