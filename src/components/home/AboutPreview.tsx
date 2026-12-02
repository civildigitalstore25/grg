"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/data/company";

export function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="bg-ivory text-ink py-20 sm:py-28 lg:py-36"
    >
      <div className="architectural-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Architectural Photography */}
          <div className="lg:col-span-6 relative">
            <div
              className="hidden sm:block absolute -top-4 -left-4 w-20 h-20 border-t border-l border-bronze pointer-events-none"
              aria-hidden="true"
            />
            <ImageReveal
              src="/images/about-studio.jpg"
              alt="Illustrative minimalist concrete and travertine pavilion interior with afternoon light"
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-ink/60">
              <span>Illustrative Architectural Study</span>
              <span className="text-bronze font-medium">
                {COMPANY.location.shortLabel}
              </span>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6 lg:pl-6">
            <SectionHeading
              label="Who We Are"
              title={"Engineering Precision.\nArchitectural Vision."}
              theme="light"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 space-y-6"
            >
              <p className="text-base sm:text-lg leading-relaxed text-ink/80">
                GRG is a professional engineering and surveying practice led by{" "}
                <strong className="font-semibold text-ink">
                  {COMPANY.principal.fullTitle}
                </strong>
                , {COMPANY.principal.designation}. We provide professional
                services across planning, approvals, estimation, elevation,
                structural design, tracing, blueprint preparation, and training
                programs.
              </p>

              {/* Subtle Bronze Rule + Principal Attribution */}
              <div className="pt-5 pb-2 border-t border-ink/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <BrandLogo size="sm" showText={false} theme="light" />
                  <div>
                    <p className="font-display text-sm font-semibold tracking-wide text-ink">
                      {COMPANY.principal.fullTitle}
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-ink/65 mt-0.5">
                      {COMPANY.principal.designation}
                    </p>
                  </div>
                </div>
                <span className="font-serif italic text-base text-bronze">
                  {COMPANY.tagline}
                </span>
              </div>

              <div className="pt-2">
                <Button href="/about" variant="charcoal" size="lg">
                  Learn More
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
