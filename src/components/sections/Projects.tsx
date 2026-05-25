"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight, Code2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROJECTS } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/constants";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

type FilterCategory = "all" | Project["category"];

const FILTERS: { value: FilterCategory; label: string }[] = [
  { value: "all",       label: "All"        },
  { value: "fullstack", label: "Full-Stack" },
  { value: "frontend",  label: "Frontend"   },
];

// Per-index accent for featured cards
const FEATURED_ACCENT = [
  { bar: "bg-sky-500",    num: "text-sky-500/20 dark:text-sky-500/10",    badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",    dot: "bg-sky-500"    },
  { bar: "bg-violet-500", num: "text-violet-500/20 dark:text-violet-500/10", badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20", dot: "bg-violet-500" },
  { bar: "bg-cyan-500",   num: "text-cyan-500/20 dark:text-cyan-500/10",   badge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",   dot: "bg-cyan-500"   },
];

// Per-index top border for grid cards
const GRID_BORDER = [
  "border-t-indigo-400",
  "border-t-sky-400",
  "border-t-violet-400",
  "border-t-cyan-400",
];

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const a = FEATURED_ACCENT[index % FEATURED_ACCENT.length];
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      className="group relative rounded-2xl border border-slate-200 dark:border-[#1e2839] bg-white dark:bg-[#0d1117] overflow-hidden"
    >
      {/* Top accent bar */}
      <div className={cn("h-0.5 w-full", a.bar)} aria-hidden="true" />

      <div className="p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">

          {/* Left: main content */}
          <div className="flex-1 min-w-0">
            {/* Number watermark + title row */}
            <div className="flex items-start gap-3 mb-3">
              <span
                className={cn("text-7xl font-black leading-none select-none shrink-0 -mt-2", a.num)}
                aria-hidden="true"
              >
                {num}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border", a.badge)}>
                    Featured
                  </span>
                  <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                    {project.category === "fullstack" ? "Full-Stack" : project.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white leading-snug">
                  {project.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[11px] font-medium rounded border border-slate-200 dark:border-[#1e2839] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#030712]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: links panel */}
          <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all",
                  "bg-sky-600 text-white hover:bg-sky-500"
                )}
              >
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#1e2839] text-slate-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 transition-all bg-transparent"
              >
                <GithubIcon className="w-3 h-3" aria-hidden="true" />
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function GridCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      className={cn(
        "group flex flex-col rounded-xl border-t-2 border border-slate-200 dark:border-[#1e2839]",
        "bg-white dark:bg-[#0d1117] overflow-hidden",
        GRID_BORDER[index % GRID_BORDER.length]
      )}
    >
      <div className="p-5 flex flex-col flex-1">
        {/* Icon + title */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
            <Code2 className="w-4 h-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          </div>
          <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mt-1">
            {project.category === "fullstack" ? "Full-Stack" : project.category}
          </span>
        </div>

        <h3 className="font-semibold text-[14px] text-zinc-900 dark:text-white leading-snug mb-2">
          {project.title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-[10px] font-medium rounded border border-slate-200 dark:border-[#1e2839] text-slate-400"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-1.5 py-0.5 text-[10px] font-medium rounded border border-slate-200 dark:border-[#1e2839] text-slate-400">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-[#1e2839]">
          {project.liveUrl && project.liveUrl !== "#" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-semibold text-sky-500 hover:text-sky-400 transition-colors"
            >
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <GithubIcon className="w-3 h-3" aria-hidden="true" />
              Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [active, setActive] = useState<FilterCategory>("all");

  const filtered = active === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === active);

  const featured    = filtered.filter(p => p.featured);
  const nonFeatured = filtered.filter(p => !p.featured);

  return (
    <section id="projects" className="section-padding bg-slate-50 dark:bg-[#050a12]">
      <div className="section-container">
        <SectionHeader
          label="Projects"
          title="Things I've Built"
          // description="A selection of projects — from real-time dispatch systems to full-stack web apps."
        />

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                active === value
                  ? "bg-sky-600 text-white"
                  : "bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-[#1e2839] text-slate-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white"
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
            transition={{ duration: 0.2 }}
          >
            {/* Featured — stacked full-width cards */}
            {featured.length > 0 && (
              <div className="space-y-4 mb-8">
                {featured.map((project, i) => (
                  <FeaturedCard key={project.id} project={project} index={i} />
                ))}
              </div>
            )}

            {/* Divider between featured and grid */}
            {featured.length > 0 && nonFeatured.length > 0 && (
              <div className="flex items-center gap-3 mb-6" aria-hidden="true">
                <div className="flex-1 h-px bg-slate-200 dark:bg-[#1e2839]" />
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-widest">More Projects</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-[#1e2839]" />
              </div>
            )}

            {/* Non-featured — 3-col grid */}
            {nonFeatured.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {nonFeatured.map((project, i) => (
                  <GridCard key={project.id} project={project} index={i} />
                ))}
              </div>
            )}

            {/* Empty state */}
            {filtered.length === 0 && (
              <div className="text-center py-16 text-slate-400 text-sm">
                No projects in this category yet.
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-[#1e2839] text-slate-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <GithubIcon className="w-4 h-4" aria-hidden="true" />
            See more on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
