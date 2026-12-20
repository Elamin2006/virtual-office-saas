"use client";

import { AboutBeliefsSection } from "@/features/marketing-about/components/about-beliefs-section";
import { AboutHeroSection } from "@/features/marketing-about/components/about-hero-section";
import { AboutStorySection } from "@/features/marketing-about/components/about-story-section";
import { AboutTeamSection } from "@/features/marketing-about/components/about-team-section";

export function MarketingAboutPage() {
  return (
    <>
      <AboutHeroSection />
      <AboutStorySection />
      <AboutBeliefsSection />
      <AboutTeamSection />
    </>
  );
}
