"use client";

import { AccessLinksSection } from "@/features/marketing-home/components/access-links-section";
import { AttendanceStepsSection } from "@/features/marketing-home/components/attendance-steps-section";
import { CtaSection } from "@/features/marketing-home/components/cta-section";
import { DriveRecordingsSection } from "@/features/marketing-home/components/drive-recordings-section";
import { FaqSection } from "@/features/marketing-home/components/faq-section";
import { HeroSection } from "@/features/marketing-home/components/hero-section";
import { LatenessSection } from "@/features/marketing-home/components/lateness-section";
import { LearnMoreSection } from "@/features/marketing-home/components/learn-more-section";
import { PricingSection } from "@/features/marketing-home/components/pricing-section";
import { RolesSection } from "@/features/marketing-home/components/roles-section";
import { TestimonialsSection } from "@/features/marketing-home/components/testimonials-section";
import { TrustedByStrip } from "@/features/marketing-home/components/trusted-by-strip";

export function MarketingHomePage() {
  return (
    <>
      <HeroSection />
      <TrustedByStrip />
      <AttendanceStepsSection />
      <LatenessSection />
      <DriveRecordingsSection />
      <AccessLinksSection />
      <RolesSection />
      <PricingSection />
      <FaqSection />
      <TestimonialsSection />
      <LearnMoreSection />
      <CtaSection />
    </>
  );
}
