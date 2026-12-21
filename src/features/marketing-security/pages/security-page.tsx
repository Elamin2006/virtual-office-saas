"use client";

import { SecurityHeroSection } from "@/features/marketing-security/components/security-hero-section";
import { SecurityProtectionSection } from "@/features/marketing-security/components/security-protection-section";
import { useTranslation } from "@/i18n/use-translation";

export function SecurityPage() {
  const { t } = useTranslation();

  return (
    <>
      <SecurityHeroSection t={t} />
      <SecurityProtectionSection t={t} />
    </>
  );
}
