"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Compass, DraftingCompass, Layers, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

const APPROACH_PILLARS = [
  {
    number: "01",
    title: "Site & Surveying Rigor",
    description:
      "Every assignment begins with accurate ground understanding, boundary clarity, and site-responsive spatial assessment.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Integrated Planning & Aesthetics",
    description:
      "Functional layouts, elevation studies, and realistic estimation are aligned early so architectural intent stays practical.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Analytical Structural Design",
    description:
      "Structural framing and load paths are developed with engineering discipline to prioritize safety, stability, and clarity on site.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Clear Technical Documentation",
    description:
      "Precision tracing, blueprint preparation, and engineering education ensure concepts translate accurately into real-world execution.",
    icon: DraftingCompass,
  },
];

export function AboutContent() {
  return (
    <>
      {/* Practice Introduction & Principal Profile */}
      <section className="bg-ivory text-ink py-20 sm:py-28 lg:py-32">
        <div className="architectural-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-8">
              <SectionHeading
                label="The Practice"
                title="Rooted in Engineering Discipline."
                theme="light"
              />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
                className="space-y-5 text-base sm:text-lg leading-relaxed text-ink/80"
              >
                <p>
                  <strong className="font-semibold text-ink">GRG</strong> is an
                  engineering, architectural planning, and surveying practice
                  based in{" "}
                  <strong className="font-semibold text-ink">
                    Thanjavur, Tamil Nadu, India
                  </strong>
                  . Guided by the principle of{" "}
                  <span className="font-serif italic text-bronze font-medium">
                    Fostering Creativity
                  </span>
                  , the practice brings together structural reliability and
                  thoughtful spatial composition.
                </p>
                <p>
                  Led by{" "}
                  <strong className="font-semibold text-ink">
                    {COMPANY.principal.fullTitle}
                  </strong>
                  , {COMPANY.principal.designation}, GRG supports residential,
                  commercial, and institutional building initiatives across
                  planning, estimation, elevation, structural design, blueprint
                  preparation, and engineering training.
                </p>
              </motion.div>

              {/* Principal Profile Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="border border-ink/15 bg-ivory-muted p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-ink/12 pb-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
                    Principal Profile
                  </span>
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-ink/60">
                    {COMPANY.name}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/55">
                      Professional Name
                    </dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-ink">
                      {COMPANY.principal.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/55">
                      Qualification
                    </dt>
                    <dd className="mt-1 font-display text-xl font-semibold text-ink">
                      {COMPANY.principal.qualification}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/55">
                      Designation
                    </dt>
                    <dd className="mt-1 font-display text-lg font-medium text-ink">
                      {COMPANY.principal.designation}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/55">
                      Practice Location
                    </dt>
                    <dd className="mt-1 text-sm text-ink/75">
                      {COMPANY.location.fullAddress}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6 space-y-8">
              <ImageReveal
                src="/images/service-structural.jpg"
                alt="Illustrative architectural photograph of board-formed concrete beams and column geometry"
                aspectClassName="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                caption="Illustrative architectural study — structural geometry and material discipline"
              />

              {/* Philosophy Block */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
                className="bg-charcoal text-ivory p-8 sm:p-10 border-l-2 border-bronze"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
                  Company Philosophy
                </span>
                <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-ivory leading-snug">
                  &ldquo;{COMPANY.tagline}&rdquo;
                </p>
                <p className="mt-4 text-sm sm:text-base text-concrete leading-relaxed">
                  Creativity in building design is most enduring when anchored
                  by structural integrity. We approach every drawing, calculation,
                  and site plan as a unified craft—balancing architectural
                  expression with responsible engineering judgment.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach to Engineering & Planning */}
      <section className="bg-charcoal text-ivory py-20 sm:py-28 lg:py-32 border-t border-ivory/10">
        <div className="architectural-container">
          <SectionHeading
            label="Methodology"
            title="Our Approach to Engineering & Planning."
            description="A structured workflow connecting surveying precision, spatial design, analytical engineering, and technical clarity."
            theme="dark"
            className="mb-14 sm:mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {APPROACH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.06 }}
                  className="border border-ivory/12 bg-charcoal-elevated p-8 sm:p-10 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold tracking-[0.22em] text-bronze">
                      {pillar.number}
                    </span>
                    <Icon className="w-5 h-5 text-bronze/85" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-concrete leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Service Areas Overview */}
      <section className="bg-ivory text-ink py-20 sm:py-28">
        <div className="architectural-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
            <SectionHeading
              label="Scope of Practice"
              title="Professional Service Areas."
              description="Explore the five core engineering, architectural, and training disciplines offered at GRG."
              theme="light"
            />
            <Button href="/services" variant="charcoal" size="md">
              Explore Detailed Services
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-ink/15">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group border-r border-b border-ink/15 p-6 sm:p-7 flex flex-col justify-between gap-6 bg-ivory hover:bg-ivory-muted transition-colors duration-300"
              >
                <div className="space-y-4">
                  <span className="font-display text-xs font-semibold tracking-[0.22em] text-bronze block">
                    {service.number}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-bronze transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ink/75 group-hover:text-bronze transition-colors">
                  View Service
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
