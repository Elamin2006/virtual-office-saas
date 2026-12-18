"use client";

import { useState } from "react";

import { AttendanceByDate } from "@/features/overview/components/attendance-by-date";
import { OfficePresence } from "@/features/overview/components/office-presence";
import { OverviewHeader } from "@/features/overview/components/overview-header";
import { OverviewStats } from "@/features/overview/components/overview-stats";
import { PunctualityChart } from "@/features/overview/components/punctuality-chart";
import { ReviewQueue } from "@/features/overview/components/review-queue";
import { TeamComparison } from "@/features/overview/components/team-comparison";

import {
  OVERVIEW_DATE,
  type AttendancePeriod,
  type OverviewTeam,
} from "@/features/overview/data/overview-mock-data";

export function OverviewPage() {
  const [selectedTeam, setSelectedTeam] = useState<OverviewTeam>("All teams");

  const [period, setPeriod] = useState<AttendancePeriod>("Today");

  const [selectedDate, setSelectedDate] = useState(OVERVIEW_DATE);

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-5 sm:space-y-6">
      <OverviewHeader
        selectedTeam={selectedTeam}
        onTeamChange={setSelectedTeam}
      />

      <OverviewStats />

      <AttendanceByDate
        period={period}
        onPeriodChange={setPeriod}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedTeam={selectedTeam}
      />

      <div className="grid gap-4 xl:grid-cols-[1.9fr_0.95fr]">
        <PunctualityChart />

        <ReviewQueue selectedTeam={selectedTeam} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.9fr_0.95fr]">
        <OfficePresence selectedTeam={selectedTeam} />

        <TeamComparison selectedTeam={selectedTeam} />
      </div>

      <p className="text-center text-[11px] text-muted-foreground">
        Dashboard preview · All attendance figures, members and activity records
        are static demonstration data.
      </p>
    </div>
  );
}
