import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ label, title, description, align = "center", className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", align === "center" ? "text-center" : "text-left", className)}>
      <span className="inline-block px-3 py-1 text-[11px] font-semibold tracking-widest uppercase rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 mb-4">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-3 text-base text-slate-500 dark:text-slate-400 leading-relaxed", align === "center" && "max-w-xl mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
