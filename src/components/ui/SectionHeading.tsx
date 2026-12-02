"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  theme = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 mb-5",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-8 bg-bronze shrink-0" aria-hidden="true" />
        <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-bronze">
          {label}
        </span>
      </div>

      <h2
        className={cn(
          "heading-section whitespace-pre-line",
          isDark ? "text-ivory" : "text-ink"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            isDark ? "text-concrete" : "text-ink/75"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
