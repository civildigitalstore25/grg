import type { Metadata } from "next";
import { ContactFormSection } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${COMPANY.name} (${COMPANY.principal.fullTitle}, ${COMPANY.principal.designation}) at ${COMPANY.location.fullAddress}. Call ${COMPANY.contact.phonePrimary} or email ${COMPANY.contact.email}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact GRG"
        title="Let's Build Something Meaningful."
        description={`Reach ${COMPANY.principal.fullTitle} in ${COMPANY.location.city}, ${COMPANY.location.state} to discuss planning, structural design, estimation, surveying, or training requirements.`}
        imageSrc="/images/brand-statement.jpg"
        imageAlt="Illustrative architectural twilight view of a modern stone and concrete building"
      />
      <ContactFormSection />
    </>
  );
}
