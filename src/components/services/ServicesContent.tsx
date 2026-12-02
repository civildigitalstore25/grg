"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesContent() {
  return (
    <>
      {/* Sticky/Inline Discipline Anchor Navigation */}
      <nav
        aria-label="Service Disciplines"
        className="bg-charcoal-elevated border-b border-ivory/12"
      >
        <div className="architectural-container py-4 overflow-x-auto">
          <ul className="flex items-center gap-6 sm:gap-8 min-w-max">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-concrete hover:text-bronze transition-colors py-1"
                >
                  <span className="font-mono text-bronze">{service.number}</span>
                  <span>{service.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Detailed Alternating Service Sections */}
      <div className="divide-y divide-ink/10">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          const isDark = !isEven;

          return (
            <section
              key={service.id}
              id={service.id}
              className={cn(
                "scroll-mt-20 py-20 sm:py-28 lg:py-32",
                isDark ? "bg-charcoal text-ivory" : "bg-ivory text-ink"
              )}
            >
              <div className="architectural-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Architectural Visual */}
                  <div
                    className={cn(
                      "lg:col-span-6",
                      isEven ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <ImageReveal
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClassName="aspect-[4/3]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <p
                      className={cn(
                        "mt-3 text-[11px] uppercase tracking-[0.18em]",
                        isDark ? "text-concrete/70" : "text-ink/55"
                      )}
                    >
                      Illustrative visual representing {service.title.toLowerCase()}
                    </p>
                  </div>

                  {/* Editorial Detail Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "lg:col-span-6 space-y-7",
                      isEven ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-sm font-semibold tracking-[0.22em] text-bronze">
                        SERVICE {service.number}
                      </span>
                      <span className="h-px w-10 bg-bronze/70" aria-hidden="true" />
                    </div>

                    <h2
                      className={cn(
                        "heading-section",
                        isDark ? "text-ivory" : "text-ink"
                      )}
                    >
                      {service.title}
                    </h2>

                    <p
                      className={cn(
                        "text-base sm:text-lg leading-relaxed",
                        isDark ? "text-concrete" : "text-ink/80"
                      )}
                    >
                      {service.detailedDescription}
                    </p>

                    {/* Key Service Information */}
                    <div
                      className={cn(
                        "pt-6 border-t space-y-4",
                        isDark ? "border-ivory/12" : "border-ink/12"
                      )}
                    >
                      <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-bronze">
                        Key Focus Areas
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.focusAreas.map((area) => (
                          <li
                            key={area}
                            className={cn(
                              "flex items-start gap-2.5 text-sm leading-relaxed",
                              isDark ? "text-ivory/85" : "text-ink/80"
                            )}
                          >
                            <Check className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p
                      className={cn(
                        "text-xs italic",
                        isDark ? "text-concrete/80" : "text-ink/60"
                      )}
                    >
                      {service.deliverablesNote}
                    </p>

                    <div className="pt-2">
                      <Button
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant={isDark ? "bronze" : "charcoal"}
                        size="lg"
                      >
                        Inquire About {service.title}
                        <ArrowUpRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
