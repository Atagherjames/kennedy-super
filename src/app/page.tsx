import { DualPromoSection } from "@/components/home/DualPromoSection";
import { FeaturedShowcaseCarousel } from "@/components/home/FeaturedShowcaseCarousel";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { LegacySection } from "@/components/home/LegacySection";
import { NextGenBanner } from "@/components/home/NextGenBanner";
import { ServicesCarousel } from "@/components/home/ServicesCarousel";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <LegacySection />
      <ServicesCarousel />
      <NextGenBanner />
      <DualPromoSection />
      <FeaturedShowcaseCarousel />
    </>
  );
}
