import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ServicesContent } from "@/components/services/ServicesContent";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore ${COMPANY.name} services led by ${COMPANY.principal.fullTitle}: Planning & Approval, Estimation & Elevation, Structural Design, Tracing & Blueprint, and Training Programs.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Services"
        title={"Comprehensive Engineering\n& Design Consultancy."}
        description="Five specialized disciplines covering planning & approval, estimation & elevation, structural design, tracing & blueprint preparation, and practical training programs."
        imageSrc="/images/service-planning.jpg"
        imageAlt="Illustrative architectural studio desk with site plans and precision brass scale ruler"
      />
      <ServicesContent />
      <ContactCTA />
    </>
  );
}
