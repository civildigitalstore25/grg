"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceItem as ServiceData } from "@/data/services";

interface ServiceItemProps {
  service: ServiceData;
  index: number;
}

export function ServiceItem({ service, index }: ServiceItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative border-t border-ivory/12 last:border-b"
    >
      <Link
        href={`/services#${service.id}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-8 sm:py-10 items-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
      >
        {/* Service Number & Bronze Indicator */}
        <div className="lg:col-span-2 flex items-center gap-4">
          <span className="font-display text-sm sm:text-base font-medium tracking-[0.18em] text-bronze">
            {service.number}
          </span>
          <span
            className="h-px w-8 bg-ivory/20 transition-all duration-500 group-hover:w-14 group-hover:bg-bronze"
            aria-hidden="true"
          />
        </div>

        {/* Service Title */}
        <div className="lg:col-span-4">
          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ivory transition-colors duration-300 group-hover:text-bronze">
            {service.title}
          </h3>
        </div>

        {/* Concise Description */}
        <div className="lg:col-span-3">
          <p className="text-sm sm:text-[15px] leading-relaxed text-concrete transition-colors duration-300 group-hover:text-ivory/85">
            {service.shortDescription}
          </p>
        </div>

        {/* Thumbnail Preview & Learn More Interaction */}
        <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-5">
          <div className="relative hidden sm:block w-24 h-16 overflow-hidden border border-ivory/15 bg-charcoal-elevated shrink-0">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="96px"
              className="object-cover opacity-80 grayscale-[25%] transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
            />
          </div>

          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory/80 transition-colors duration-300 group-hover:text-bronze whitespace-nowrap">
            Learn More
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
