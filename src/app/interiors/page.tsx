import type { Metadata } from "next";
import { Hero } from "@/interiors/components/home/Hero";
import { Philosophy } from "@/interiors/components/home/Philosophy";
import { HorizontalGallery } from "@/interiors/components/home/HorizontalGallery";
import { QuoteParallax } from "@/interiors/components/home/QuoteParallax";
import { ServicesMarquee } from "@/interiors/components/home/ServicesMarquee";
import { SelectedWorks } from "@/interiors/components/home/SelectedWorks";

export const metadata: Metadata = {
  title: "Brunst Interiors — Of All Existing Designs, Yours Will Stand Out",
  description:
    "A la teva manera / in your own way! Built around your personality across residential, commercial, cafés & bakehouses, styling, remodeling, and office spaces.",
};

export default function InteriorsHomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <HorizontalGallery />
      <QuoteParallax />
      <ServicesMarquee />
      <SelectedWorks />
    </>
  );
}
