"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ARCHITECTURAL_GALLERY } from "@/data/company";
import { cn } from "@/lib/utils";

export function ProjectGallery() {
  return (
    <section className="bg-charcoal-elevated text-ivory py-20 sm:py-28 lg:py-36 border-t border-ivory/10">
      <div className="architectural-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <SectionHeading
            label="Architectural Showcase"
            title="Spaces. Structures. Possibilities."
            description="Illustrative architectural and engineering studies exploring residential elevations, commercial geometry, structural framing, and technical documentation."
            theme="dark"
          />
          <p className="text-xs uppercase tracking-[0.18em] text-concrete/80 max-w-xs lg:text-right">
            Illustrative design references — not completed GRG client projects.
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {ARCHITECTURAL_GALLERY.map((item, idx) => {
            const colSpan =
              idx === 0
                ? "md:col-span-7"
                : idx === 1
                ? "md:col-span-5"
                : idx === 2
                ? "md:col-span-4"
                : idx === 3
                ? "md:col-span-4"
                : "md:col-span-4";

            const aspect =
              idx <= 1 ? "aspect-[16/10]" : "aspect-[4/3]";

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative overflow-hidden bg-charcoal border border-ivory/10",
                  colSpan
                )}
              >
                <div className={cn("relative w-full overflow-hidden", aspect)}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95"
                    aria-hidden="true"
                  />

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col gap-1">
                    <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-bronze">
                      {item.category}
                    </span>
                    <span className="text-xs sm:text-sm text-ivory/85 leading-snug">
                      {item.caption}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
