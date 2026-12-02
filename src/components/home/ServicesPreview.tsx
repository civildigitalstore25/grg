"use client";

import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceItem } from "@/components/ui/ServiceItem";
import { SERVICES } from "@/data/services";

export function ServicesPreview() {
  return (
    <section className="bg-charcoal text-ivory py-20 sm:py-28 lg:py-36">
      <div className="architectural-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <SectionHeading
            label="What We Do"
            title="Expertise That Shapes Every Structure."
            description="Five focused disciplines bridging architectural clarity, surveying accuracy, and structural engineering integrity."
            theme="dark"
          />

          <div className="shrink-0">
            <Button href="/services" variant="outline-light" size="md">
              View All Services
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div>
          {SERVICES.map((service, index) => (
            <ServiceItem key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
