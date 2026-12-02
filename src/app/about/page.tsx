import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { ContactCTA } from "@/components/home/ContactCTA";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${COMPANY.name}, led by ${COMPANY.principal.fullTitle}, ${COMPANY.principal.designation} in ${COMPANY.location.city}, ${COMPANY.location.state}, ${COMPANY.location.country}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About GRG"
        title={"Engineering Knowledge.\nCreative Thinking."}
        description="A disciplined structural engineering, architectural planning, and surveying practice shaped around precision, buildability, and thoughtful design."
        imageSrc="/images/about-studio.jpg"
        imageAlt="Illustrative minimalist architectural concrete and travertine pavilion interior"
      />
      <AboutContent />
      <ContactCTA />
    </>
  );
}
