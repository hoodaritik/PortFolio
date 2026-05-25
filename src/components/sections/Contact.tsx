"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, MapPin, Check, Loader2, Clock, ArrowRight, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const schema = z.object({
  name:    z.string().min(2,  "At least 2 characters"),
  email:   z.string().email("Enter a valid email"),
  subject: z.string().min(4,  "At least 4 characters"),
  message: z.string().min(20, "At least 20 characters"),
});
type FormData = z.infer<typeof schema>;
type Status   = "idle" | "loading" | "success" | "error";

const inputCls = (err: boolean) => cn(
  "w-full px-3.5 py-2.5 rounded-lg text-sm",
  "bg-slate-50 dark:bg-[#0d1117] border",
  "text-zinc-900 dark:text-white placeholder-slate-400",
  "focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500/60",
  "transition-colors",
  err
    ? "border-red-400/60"
    : "border-slate-200 dark:border-[#1e2839]"
);

const INFO = [
  { icon: Mail,   label: "Email",         value: SITE_CONFIG.email,    href: `mailto:${SITE_CONFIG.email}` as string | null },
  { icon: MapPin, label: "Location",      value: SITE_CONFIG.location, href: null },
  { icon: Clock,  label: "Response Time", value: "Within 24 hours",    href: null },
];

const SOCIALS = [
  { icon: GithubIcon,   href: SITE_CONFIG.github,   label: "GitHub",   sub: "@hoodaritik"  },
  { icon: LinkedinIcon, href: SITE_CONFIG.linkedin,  label: "LinkedIn", sub: "in/ritikhooda" },
];

export function Contact() {
  const [status, setStatus]   = useState<Status>("idle");
  const [copied, setCopied]   = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-padding bg-white dark:bg-[#030712]">
      <div className="section-container">
        <SectionHeader
          label="Contact"
          title="Let's Work Together"
          description="Have a project in mind or just want to say hello? My inbox is open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* ── Left sidebar ── */}
          <div className="lg:col-span-2 space-y-4">

            {/* Info cards */}
            <div className="rounded-xl border border-slate-200 dark:border-[#1e2839] bg-slate-50 dark:bg-[#0d1117] divide-y divide-slate-100 dark:divide-[#1e2839] overflow-hidden">
              {INFO.map(({ icon: Icon, label, value, href }) => {
                const isEmail = label === "Email";
                const inner = (
                  <div className="flex items-center gap-3 px-5 py-3.5">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-sky-500" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">{label}</p>
                      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">{value}</p>
                    </div>
                    {isEmail && (
                      <button
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-sky-500 hover:bg-sky-500/10 transition-all"
                      >
                        {copied
                          ? <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                          : <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        }
                      </button>
                    )}
                  </div>
                );
                return href ? (
                  <a key={label} href={href} className="block hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors">
                    {inner}
                  </a>
                ) : (
                  <div key={label}>{inner}</div>
                );
              })}
            </div>

            {/* Social links */}
            <div className="rounded-xl border border-slate-200 dark:border-[#1e2839] bg-slate-50 dark:bg-[#0d1117] overflow-hidden divide-y divide-slate-100 dark:divide-[#1e2839]">
              <p className="px-5 pt-4 pb-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                Connect
              </p>
              {SOCIALS.map(({ icon: Icon, href, label, sub }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors group"
                >
                  <Icon className="w-4 h-4 text-slate-400 group-hover:text-sky-500 transition-colors shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
                    <p className="text-xs text-slate-400">{sub}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-sky-400 ml-auto shrink-0 transition-colors" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Availability badge */}
            <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400 opacity-50" />
                <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Available for freelance &amp; full-time roles
              </p>
            </div>
          </div>

          {/* ── Right form ── */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-slate-200 dark:border-[#1e2839] bg-slate-50 dark:bg-[#0d1117] overflow-hidden">
              {/* Form header bar */}
              <div className="px-7 py-5 border-b border-slate-100 dark:border-[#1e2839] bg-white dark:bg-[#0a0f1a]">
                <h3 className="font-semibold text-[15px] text-zinc-900 dark:text-white">Send a Message</h3>
                <p className="text-xs text-slate-500 mt-0.5">I read every message personally.</p>
              </div>

              <div className="p-7">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="ok"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                        <Check className="w-6 h-6 text-emerald-500" aria-hidden="true" />
                      </div>
                      <h4 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1">Message sent!</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        I&apos;ll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-4"
                      noValidate
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label htmlFor="contact-name" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                            Name
                          </label>
                          <input
                            id="contact-name"
                            {...register("name")}
                            placeholder="Your name"
                            autoComplete="name"
                            className={inputCls(!!errors.name)}
                          />
                          {errors.name && (
                            <p role="alert" className="text-xs text-red-500">{errors.name.message}</p>
                          )}
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="contact-email" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                            Email
                          </label>
                          <input
                            id="contact-email"
                            {...register("email")}
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            className={inputCls(!!errors.email)}
                          />
                          {errors.email && (
                            <p role="alert" className="text-xs text-red-500">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="contact-subject" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          {...register("subject")}
                          placeholder="Project inquiry"
                          className={inputCls(!!errors.subject)}
                        />
                        {errors.subject && (
                          <p role="alert" className="text-xs text-red-500">{errors.subject.message}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="contact-message" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          {...register("message")}
                          rows={5}
                          placeholder="Tell me about your project…"
                          className={cn(inputCls(!!errors.message), "resize-none")}
                        />
                        {errors.message && (
                          <p role="alert" className="text-xs text-red-500">{errors.message.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" aria-hidden="true" />
                            Send Message
                          </>
                        )}
                      </button>

                      {status === "error" && (
                        <p role="alert" className="text-xs text-red-400 text-center">
                          Something went wrong. Email me directly at{" "}
                          <a href={`mailto:${SITE_CONFIG.email}`} className="underline underline-offset-2">
                            {SITE_CONFIG.email}
                          </a>
                        </p>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
