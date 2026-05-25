"use client";

import { Code2, Layers, Server, Gauge, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, typeof Code2> = {
  Code2,
  Layers,
  Server,
  Gauge,
};

const COLORS = [
  {
    icon: "text-sky-500",
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
    dot: "bg-sky-500",
    bar: "bg-sky-500",
  },
  {
    icon: "text-violet-500",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    dot: "bg-violet-500",
    bar: "bg-violet-500",
  },
  {
    icon: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    dot: "bg-cyan-500",
    bar: "bg-cyan-500",
  },
  {
    icon: "text-indigo-500",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    dot: "bg-indigo-500",
    bar: "bg-indigo-500",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-slate-50 dark:bg-[#050a12]"
    >
      <div className="section-container">
        <SectionHeader
          label="Services"
          title="What I Offer"
          // description="Whether you need a full product or specific expertise — I can help."
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? Code2;
            const c = COLORS[i % COLORS.length];

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="
                  flex flex-col
                  rounded-2xl
                  border border-slate-200 dark:border-[#1e2839]
                  bg-white dark:bg-[#0d1117]
                  overflow-hidden
                  shadow-sm
                  hover:shadow-md
                  transition-all duration-300
                "
              >
                {/* Accent Bar */}
                <div
                  className={cn("h-1 w-full", c.bar)}
                  aria-hidden="true"
                />

                {/* Content */}
                <div className="p-7 flex flex-col flex-1 items-center text-center">
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl border flex items-center justify-center mb-5 shrink-0",
                      c.bg,
                      c.border
                    )}
                  >
                    <Icon
                      className={cn("w-6 h-6", c.icon)}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-lg text-zinc-900 dark:text-white mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 max-w-sm">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="w-full space-y-3 pt-5 border-t border-slate-100 dark:border-[#1e2839] flex flex-col items-center">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="
                          text-sm
                          text-slate-500 dark:text-slate-400
                          flex items-center justify-center gap-2
                        "
                      >
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full shrink-0",
                            c.dot
                          )}
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="
            relative
            rounded-3xl
            overflow-hidden
            border border-sky-500/20
            bg-gradient-to-br from-sky-600 to-indigo-600
            p-10
            text-center
            shadow-xl
          "
        >
          {/* Glow Overlay */}
          <div
            className="absolute inset-0 bg-white/5 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-200 mb-3">
              Ready to collaborate?
            </p>

            <h3 className="text-3xl font-bold text-white mb-3">
              Let&apos;s build something great
            </h3>

            <p className="text-sky-100 text-sm mb-7 max-w-lg leading-relaxed">
              Bring your idea — I&apos;ll handle the engineering. From MVP to
              production-ready scalable applications.
            </p>

            <a
              href="#contact"
              className="
                inline-flex items-center gap-2
                px-7 py-3
                rounded-xl
                bg-white
                text-sky-700
                text-sm
                font-semibold
                hover:bg-sky-50
                transition-all duration-300
                shadow-md
                hover:scale-105
              "
            >
              Start a Project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}