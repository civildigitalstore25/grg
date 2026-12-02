import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { BrandStatement } from "@/components/home/BrandStatement";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Hero } from "@/components/home/Hero";
import { ProjectGallery } from "@/components/home/ProjectGallery";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: `${COMPANY.name} | Structural Engineering, Architectural Planning & Surveying`,
  description:
    "GRG — Led by G.R. Gowtham, M.E., Structural Engineer and Licensed Surveyor in Thanjavur, India. Services in planning & approval, estimation & elevation, structural design, tracing & blueprint, and training programs.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <ProjectGallery />
      <WhyChooseUs />
      <BrandStatement />
      <ContactCTA />
    </>
  );
}
