"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Download, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";

const ROLES = [
  "Full Stack Developer",
  "AI Enthusiast",
  "Machine Learning",
  "Artificial Intelligence",
  "React & Next.js Engineer",
  "UI/UX Implementer",
  "Backend Developer",
];

function Typewriter() {
  const [idx, setIdx]             = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase]         = useState<"type" | "wait" | "del">("type");

  useEffect(() => {
    const cur = ROLES[idx];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "type") {
      if (displayed.length < cur.length) {
        t = setTimeout(() => setDisplayed(cur.slice(0, displayed.length + 1)), 60);
      } else {
        t = setTimeout(() => setPhase("wait"), 2000);
      }
    } else if (phase === "wait") {
      t = setTimeout(() => setPhase("del"), 300);
    } else {
      if (displayed.length > 0) {
        t = setTimeout(() => setDisplayed(cur.slice(0, displayed.length - 1)), 30);
      } else {
        t = setTimeout(() => {
          setIdx(i => (i + 1) % ROLES.length);
          setPhase("type");
        }, 0);
      }
    }
    return () => clearTimeout(t);
  }, [displayed, phase, idx]);

  return (
    <span className="inline-flex items-center gap-0.5">
      <span className="text-sky-500 dark:text-sky-400">{displayed}</span>
      <span className="inline-block w-[2px] h-[1.1em] bg-sky-500 dark:bg-sky-400 align-middle cursor-blink" />
    </span>
  );
}

const fadeUp = (delay: number) => ({
  initial:    { opacity: 0, y: 16 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.5, delay },
});

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-white dark:bg-[#030712] overflow-hidden"
    >
      {/* Decorative glows */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[500px] rounded-full bg-sky-500/8 dark:bg-sky-500/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-80 h-80 rounded-full bg-violet-500/6 dark:bg-violet-500/10 blur-[100px]" />
      </div>

      <div className="section-container relative z-10 pt-28 pb-24">

        {/* Status badge */}
        <motion.div {...fadeUp(0.1)}>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400 opacity-60" />
              <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Available for work · {SITE_CONFIG.location}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.05]"
        >
          {SITE_CONFIG.name.split(" ")[0]}{" "}
          <span className="text-gradient">{SITE_CONFIG.name.split(" ")[1]}</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          {...fadeUp(0.3)}
          className="mt-4 text-xl sm:text-2xl font-medium text-slate-500 dark:text-slate-400 h-9 flex items-center"
        >
          <Typewriter />
        </motion.div>

        {/* Bio */}
        <motion.p
          {...fadeUp(0.4)}
          className="mt-5 text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-[520px]"
        >
          I build fast, accessible web products — from database to UI. Currently at{" "}
          <span className="font-semibold text-zinc-800 dark:text-slate-200">QRyde</span>, shipping
          real-time dispatch and workforce systems.
        </motion.p>

        {/* CTA buttons */}
        <motion.div {...fadeUp(0.5)} className="mt-7 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm text-white bg-sky-600 hover:bg-sky-500 transition-colors shadow-sm"
          >
            View My Work
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-white/10 hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-white dark:hover:border-white/25 transition-all"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-white/10 hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-white dark:hover:border-white/25 transition-all"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Contact
          </a>
        </motion.div>

        {/* Socials + stack tags */}
        <motion.div {...fadeUp(0.6)} className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-sky-600 dark:hover:text-white hover:border-sky-400/50 dark:hover:border-white/25 transition-all"
          >
            <GithubIcon className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-sky-600 dark:hover:text-white hover:border-sky-400/50 dark:hover:border-white/25 transition-all"
          >
            <LinkedinIcon className="w-4 h-4" aria-hidden="true" />
          </a>

          <span className="w-px h-5 bg-slate-200 dark:bg-white/10" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-1.5">
            {["React", "Next.js", "TypeScript", "Node.js", "NestJS"].map(tag => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-white/[0.03]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600"
        aria-hidden="true"
      >
        <span className="text-[9px] font-mono tracking-[0.2em] uppercase">scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
