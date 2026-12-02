"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] flex items-end pb-14 pt-32 sm:pb-20 lg:pb-24 overflow-hidden bg-charcoal"
      aria-label="GRG Hero"
    >
      {/* Background Photography with subtle entrance zoom and scroll parallax */}
      <motion.div
        style={{ y: imageY }}
        initial={{ scale: 1.09, opacity: 0.75 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -top-8 -bottom-8 will-change-transform"
      >
        <Image
          src="/images/hero-architecture.jpg"
          alt="Contemporary architectural structure with cantilevered concrete and warm bronze detailing at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Architectural Overlays for high contrast and editorial depth */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/45 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle architectural grid guide lines */}
      <div
        className="architectural-container absolute inset-0 pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <div className="h-full border-x border-ivory/8 relative">
          <div className="absolute right-0 top-32 bottom-20 w-px bg-ivory/6 -translate-x-[32%]" />
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="architectural-container relative z-10 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Asymmetrical Left Editorial Block */}
          <div className="lg:col-span-8 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-px w-10 bg-bronze" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-bronze">
                Structural Engineering | Architectural Design
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="heading-hero text-ivory"
            >
              Building Ideas.
              <br />
              <span className="text-ivory/95">Engineering Excellence.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-ivory/80"
            >
              Transforming concepts into thoughtfully planned, structurally sound
              spaces through engineering precision and architectural creativity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href="/services" variant="bronze" size="lg">
                Explore Our Services
                <ArrowUpRight className="w-4 h-4" />
              </Button>
              <Button href="/contact" variant="outline-light" size="lg">
                Contact Us
              </Button>
            </motion.div>
          </div>

          {/* Right Meta Column: Tagline, Location & Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-row lg:flex-col justify-between lg:items-end gap-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-ivory/15"
          >
            <div className="lg:text-right space-y-2">
              <p className="font-serif italic text-xl sm:text-2xl text-bronze-light">
                {COMPANY.tagline}
              </p>
              <p className="text-xs tracking-[0.2em] uppercase text-concrete">
                {COMPANY.principal.fullTitle}
              </p>
              <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-ivory/75 lg:justify-end">
                <MapPin className="w-3.5 h-3.5 text-bronze" />
                {COMPANY.location.shortLabel}
              </p>
            </div>

            <a
              href="#about-preview"
              className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ivory/70 hover:text-bronze transition-colors self-end"
              aria-label="Scroll to Who We Are section"
            >
              <span className="hidden sm:inline">Scroll</span>
              <span className="w-9 h-9 border border-ivory/25 group-hover:border-bronze flex items-center justify-center transition-colors">
                <ArrowDown className="w-4 h-4 text-bronze animate-bounce" />
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
