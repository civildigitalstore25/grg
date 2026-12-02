"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { COMPANY } from "@/data/company";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export function PageHero({
  label,
  title,
  description,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 bg-charcoal text-ivory overflow-hidden border-b border-ivory/10">
      {/* Background Photo */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.45 }}
        animate={{ scale: 1, opacity: 0.32 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 pointer-events-none"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Overlays */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="architectural-container relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              {label}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="heading-hero text-ivory whitespace-pre-line"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory/80"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-10 pt-6 border-t border-ivory/12 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-concrete"
          >
            <span>
              {COMPANY.name} — {COMPANY.principal.fullTitle}
            </span>
            <span className="text-bronze">{COMPANY.location.shortLabel}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
