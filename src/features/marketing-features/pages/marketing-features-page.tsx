"use client";

import { DetailsComparisonSection } from "@/features/marketing-features/components/details-comparison-section";
import { FeaturesHeroSection } from "@/features/marketing-features/components/features-hero-section";
import { SixPartsSection } from "@/features/marketing-features/components/six-parts-section";

export function MarketingFeaturesPage() {
  return (
    <>
      <FeaturesHeroSection />
      <SixPartsSection />
      <DetailsComparisonSection />
    </>
  );
}
