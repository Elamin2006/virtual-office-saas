"use client";

import { Container } from "@/components/shared/container";
import { ReportsCard, SmartAttendanceCard } from "@/features/marketing-features/components/attendance-report-cards";
import {
  AccessLinksCard,
  RecordingsCard,
  SchedulesCard,
} from "@/features/marketing-features/components/feature-preview-cards";
import { VirtualOfficeCard } from "@/features/marketing-features/components/virtual-office-card";
import { useTranslation } from "@/i18n/use-translation";

const SIX_PARTS_HEADING_ID = "marketing-features-six-parts-heading";

export function SixPartsSection() {
  const { t } = useTranslation();

  return (
    <section
      id="six-parts"
      aria-labelledby={SIX_PARTS_HEADING_ID}
      className="bg-white"
    >
      <Container className="py-16 sm:py-20 lg:py-22">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id={SIX_PARTS_HEADING_ID}
            className="text-heading-24 font-bold tracking-tight text-slate-950 sm:text-heading-32"
          >
            {t("marketingFeatures.sixParts.title")}
          </h2>

          <p className="body-sm-regular mt-2.5 text-slate-600 sm:body-md-regular">
            {t("marketingFeatures.sixParts.description")}
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <VirtualOfficeCard />
          </div>

          <div className="flex flex-col gap-5">
            <SmartAttendanceCard />
            <ReportsCard />
          </div>

          <div className="grid gap-5 md:grid-cols-3 lg:col-span-3">
            <SchedulesCard />
            <RecordingsCard />
            <AccessLinksCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
