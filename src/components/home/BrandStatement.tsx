"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";

export function BrandStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 sm:py-36 lg:py-44 overflow-hidden bg-charcoal text-ivory"
    >
      {/* Background Architectural Photograph with Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
      >
        <Image
          src="/images/brand-statement.jpg"
          alt="Illustrative monumental contemporary stone and concrete building at twilight"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark Architectural Overlay */}
      <div
        className="absolute inset-0 bg-charcoal/72 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/80 pointer-events-none"
        aria-hidden="true"
      />

      <div className="architectural-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-bronze">
              Philosophy
            </span>
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
          </div>

          <h2 className="heading-section text-ivory">
            Great Structures Begin With Great Thinking.
          </h2>

          <p className="mt-6 font-serif italic text-xl sm:text-2xl text-ivory/85 max-w-2xl mx-auto leading-relaxed">
            Fostering Creativity through thoughtful planning, engineering
            precision, and design.
          </p>

          <div className="mt-10">
            <Button href="/contact" variant="bronze" size="lg">
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
