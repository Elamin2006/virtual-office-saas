import type { ReportMemberRow } from "@/features/reports/data/reports-mock";
import { cn } from "@/lib/utils";

const HEADER_CELL_CLASSES =
  "body-xs-medium bg-[#F7F9FE] px-4 py-3 text-left font-medium text-muted-foreground first:rounded-l-xl last:rounded-r-xl";

const ROW_CELL_CLASSES = "border-b border-border px-4 py-3 align-middle";

interface ReportsMembersTableProps {
  rows: readonly ReportMemberRow[];
}

export function ReportsMembersTable({ rows }: ReportsMembersTableProps) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-225 border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          Report metrics by member for the selected period
        </caption>

        <thead>
          <tr>
            <th scope="col" className={HEADER_CELL_CLASSES}>
              Member
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Role
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Sessions
            </th>

            <th scope="col" className={cn(HEADER_CELL_CLASSES, "min-w-42")}>
              Punctuality
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Avg. lateness
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Connected / scheduled
            </th>

            <th scope="col" className={HEADER_CELL_CLASSES}>
              Left early
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center">
                <p className="body-sm-medium text-foreground">
                  No member report data for this period.
                </p>

                <p className="body-xs-regular mt-1 text-muted-foreground">
                  Try a different report period.
                </p>
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                <td className={cn(ROW_CELL_CLASSES, "min-w-55")}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "body-xs-medium flex size-9 shrink-0 items-center justify-center rounded-full text-white",
                        row.avatarClassName,
                      )}
                    >
                      {row.initials}
                    </span>

                    <div className="min-w-0">
                      <p className="body-sm-medium truncate font-semibold text-foreground">
                        {row.name}
                      </p>

                      <p className="body-xs-regular text-muted-foreground">
                        {row.team}
                      </p>
                    </div>
                  </div>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-medium whitespace-nowrap text-foreground",
                  )}
                >
                  {row.role}
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-medium whitespace-nowrap tabular-nums text-foreground",
                  )}
                >
                  {row.attendedSessions} / {row.scheduledSessions}
                </td>

                <td className={cn(ROW_CELL_CLASSES, "whitespace-nowrap")}>
                  <div className="flex items-center gap-2.5">
                    <PunctualityProgressBar
                      percent={row.punctualityPercent}
                      label={`Punctuality for ${row.name}`}
                    />

                    <span className="body-xs-medium tabular-nums text-foreground">
                      {row.punctualityPercent}%
                    </span>
                  </div>
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums text-foreground",
                  )}
                >
                  {row.avgLatenessMin} min
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums text-foreground",
                  )}
                >
                  {row.connectedHours}h / {row.scheduledHours}h
                </td>

                <td
                  className={cn(
                    ROW_CELL_CLASSES,
                    "body-sm-regular whitespace-nowrap tabular-nums text-foreground",
                  )}
                >
                  {row.leftEarly}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

interface PunctualityProgressBarProps {
  percent: number;
  label: string;
}

function PunctualityProgressBar({
  percent,
  label,
}: PunctualityProgressBarProps) {
  const clamped = Math.min(Math.max(percent, 0), 100);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-valuetext={`${clamped}%`}
      className="h-1.5 w-19.5 shrink-0 overflow-hidden rounded-full bg-[#DDE3F2]"
    >
      <div
        className="h-full rounded-full bg-[linear-gradient(90deg,#9360FF_0%,#15CDF3_100%)]"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
