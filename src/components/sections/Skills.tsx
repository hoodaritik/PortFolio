"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SKILLS } from "@/lib/data";
import type { Skill } from "@/types";
import { cn } from "@/lib/utils";

type Category = "all" | Skill["category"];

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "all",      label: "All"      },
  { value: "frontend", label: "Frontend" },
  { value: "backend",  label: "Backend"  },
  { value: "tools",    label: "Tools"    },
];

const BAR_COLOR: Record<Skill["category"], string> = {
  frontend: "bg-sky-500",
  backend:  "bg-violet-500",
  tools:    "bg-indigo-500",
  design:   "bg-cyan-500",
};

const LEVEL_LABEL = (level: number) =>
  level >= 90 ? "Expert" : level >= 75 ? "Advanced" : level >= 60 ? "Proficient" : "Familiar";

function SkillRow({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="flex items-center gap-3 group"
    >
      {/* Label */}
      <div
        className="w-36 shrink-0 text-sm font-medium text-slate-700 dark:text-slate-300 truncate"
        title={skill.name}
      >
        {skill.name}
      </div>

      {/* Bar track */}
      <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <motion.div
          className={cn("h-full rounded-full", BAR_COLOR[skill.category])}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 0.8, delay: index * 0.04 + 0.1 }}
        />
      </div>

      {/* Level label */}
      <div className="w-16 shrink-0 text-right">
        <span className="text-[10px] font-medium text-slate-400 tabular-nums group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
          {LEVEL_LABEL(skill.level)}
        </span>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const [active, setActive] = useState<Category>("all");
  const filtered = active === "all" ? SKILLS : SKILLS.filter(s => s.category === active);

  return (
    <section id="skills" className="section-padding bg-white dark:bg-[#030712]">
      <div className="section-container">
        <SectionHeader
          label="Skills"
          title="Technical Stack"
          // description="Technologies I use in production — constantly learning, always building."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                active === value
                  ? "bg-sky-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-[#0d1117] border border-slate-200 dark:border-[#1e2839] text-slate-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3.5"
          >
            {filtered.map((skill, i) => (
              <SkillRow key={skill.name} skill={skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
