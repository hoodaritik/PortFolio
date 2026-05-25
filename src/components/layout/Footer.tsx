import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { SITE_CONFIG, NAV_ITEMS } from "@/lib/constants";

const SOCIALS = [
  { icon: GithubIcon,   href: SITE_CONFIG.github,            label: "GitHub"   },
  { icon: LinkedinIcon, href: SITE_CONFIG.linkedin,          label: "LinkedIn" },
  { icon: Mail,         href: `mailto:${SITE_CONFIG.email}`, label: "Email"    },
];

export function Footer() {
  const year     = new Date().getFullYear();
  const initials = SITE_CONFIG.name.split(" ").map(n => n[0]).join("");

  return (
    <footer className="border-t border-slate-200 dark:border-[#1e2839] bg-white dark:bg-[#030712]">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center shrink-0">
                <span className="text-white text-[11px] font-bold">{initials}</span>
              </div>
              <span className="font-bold text-zinc-900 dark:text-white">
                {SITE_CONFIG.name.split(" ")[0]}<span className="text-sky-500 font-black">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[14rem]">
              Full-stack developer building fast, accessible web products.
            </p>
            <div className="flex items-center gap-2 mt-4">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-slate-200 dark:border-[#1e2839] flex items-center justify-center text-slate-400 hover:text-sky-500 hover:border-sky-400/40 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">Pages</h4>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">Get in Touch</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Open to freelance and full-time opportunities.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Start a Project
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-[#1e2839] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="text-xs text-slate-400">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
