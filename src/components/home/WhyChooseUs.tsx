"use client";

import { motion } from "framer-motion";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_CHOOSE_POINTS } from "@/data/company";

export function WhyChooseUs() {
  return (
    <section className="bg-ivory text-ink py-20 sm:py-28 lg:py-36">
      <div className="architectural-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky-style Architectural Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <SectionHeading
              label="Why Choose GRG"
              title="Precision in Every Detail."
              description="Every structure demands disciplined thinking before a single line is drawn or foundation is poured."
              theme="light"
            />

            <ImageReveal
              src="/images/showcase-detail.jpg"
              alt="Illustrative architectural detail of cantilevered concrete and travertine staircase with bronze handrail"
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 40vw"
              caption="Illustrative architectural study — structural cantilever & detail refinement"
            />
          </div>

          {/* Right Editorial Points */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="border-t border-ink/15">
              {WHY_CHOOSE_POINTS.map((point, index) => (
                <motion.div
                  key={point.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-8 sm:py-10 border-b border-ink/15 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2 flex items-center gap-3">
                    <span className="font-display text-sm font-semibold tracking-[0.2em] text-bronze">
                      {point.number}
                    </span>
                    <span className="h-px w-6 bg-bronze/60 hidden sm:inline-block" />
                  </div>

                  <div className="sm:col-span-10 space-y-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      {point.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-ink/75">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
