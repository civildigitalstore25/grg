"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";

export function ContactCTA() {
  return (
    <section className="bg-charcoal text-ivory py-20 sm:py-28 border-t border-ivory/10">
      <div className="architectural-container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="border border-ivory/14 bg-charcoal-elevated p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-bronze" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-bronze">
                Consultancy Inquiry
              </span>
            </div>

            <h2 className="heading-section text-ivory">
              Have a Project in Mind?
            </h2>

            <p className="text-base sm:text-lg text-concrete max-w-xl leading-relaxed">
              Let&apos;s discuss your requirements and explore the possibilities
              for your next project.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:justify-end gap-4">
            <Button
              href={COMPANY.contact.phonePrimaryHref}
              variant="bronze"
              size="lg"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </Button>

            <Button
              href={COMPANY.contact.whatsappHref}
              variant="outline-light"
              size="lg"
              external
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </Button>
          </div>

          <div className="lg:col-span-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-concrete">
            <span>
              Office: {COMPANY.location.fullAddress}
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-bronze hover:text-bronze-light uppercase tracking-[0.18em] font-medium transition-colors"
            >
              Open Contact &amp; Inquiry Form
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
