"use client";

import { useState } from "react";

import {
  EmailScheduleDialog,
  type EmailScheduleResult,
} from "@/features/reports/components/email-schedule-dialog";
import { ReportsHoursChart } from "@/features/reports/components/reports-hours-chart";
import { ReportsMembersTable } from "@/features/reports/components/reports-members-table";
import { ReportsPageHeader } from "@/features/reports/components/reports-page-header";
import { ReportsPunctualityChart } from "@/features/reports/components/reports-punctuality-chart";
import { ReportsToolbar } from "@/features/reports/components/reports-toolbar";
import {
  REPORTS_DEMO_DATA,
  REPORTS_DEMO_DEFAULT_PERIOD,
  type ReportPeriod,
} from "@/features/reports/data/reports-mock";
import { exportReportMembersToExcel } from "@/features/reports/utils/reports-export";

export function ReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>(
    REPORTS_DEMO_DEFAULT_PERIOD,
  );
  const [isEmailScheduleOpen, setIsEmailScheduleOpen] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const dataset = REPORTS_DEMO_DATA[period];

  async function handleExport() {
    try {
      await exportReportMembersToExcel(dataset.members, period);
      setDemoNotice(
        `Exported ${dataset.members.length} member report rows to Excel.`,
      );
    } catch {
      setDemoNotice(
        "The Excel export could not be generated. Please try again.",
      );
    }
  }

  function openEmailScheduleDialog() {
    setDemoNotice(null);
    setIsEmailScheduleOpen(true);
  }

  function handleScheduled(result: EmailScheduleResult) {
    setIsEmailScheduleOpen(false);

    const recipientLabel =
      result.recipientCount === 1 ? "recipient" : "recipients";

    setDemoNotice(
      `Demo only: a ${result.frequencyLabel.toLowerCase()} email report for ${result.recipientCount} ${recipientLabel} passed validation. No report was scheduled.`,
    );
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <ReportsPageHeader
        title="Reports"
        description="Scheduled vs attended, punctuality and connected time."
        onExport={() => void handleExport()}
        exportDisabled={dataset.members.length === 0}
      />

      <ReportsToolbar
        period={period}
        onPeriodChange={setPeriod}
        onEmailSchedule={openEmailScheduleDialog}
      />

      {demoNotice ? (
        <p
          role="status"
          className="body-xs-regular rounded-lg border border-border bg-card px-3.5 py-2.5 text-muted-foreground"
        >
          {demoNotice}
        </p>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-2">
        <ReportsHoursChart
          points={dataset.hours.points}
          axisMaxHours={dataset.hours.axisMaxHours}
        />
        <ReportsPunctualityChart
          points={dataset.punctuality.points}
          axisMinPercent={dataset.punctuality.axisMinPercent}
          axisMaxPercent={dataset.punctuality.axisMaxPercent}
        />
      </div>

      <section
        aria-labelledby="reports-by-member-title"
        className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6"
      >
        <h2
          id="reports-by-member-title"
          className="text-body-md font-semibold tracking-tight text-foreground"
        >
          By member
        </h2>
        <ReportsMembersTable rows={dataset.members} />
      </section>

      {isEmailScheduleOpen ? (
        <EmailScheduleDialog
          onClose={() => setIsEmailScheduleOpen(false)}
          onScheduled={handleScheduled}
        />
      ) : null}
    </div>
  );
}
