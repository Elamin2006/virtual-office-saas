import Link from "next/link";

import {
  OverviewCard,
  OverviewCardHeader,
} from "@/features/overview/components/overview-card";

import {
  AVATAR_COLORS,
  REVIEW_ITEMS,
  REVIEW_STATUS_COLORS,
  REVIEW_STATUS_DOT_COLORS,
  type OverviewTeam,
  type ReviewItem,
} from "@/features/overview/data/overview-mock-data";

function ReviewStatus({ item }: { item: ReviewItem }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${REVIEW_STATUS_COLORS[item.tone]}`}
    >
      <span
        className={`size-1.5 rounded-full ${REVIEW_STATUS_DOT_COLORS[item.tone]}`}
      />

      {item.status}
    </span>
  );
}

interface ReviewQueueProps {
  selectedTeam: OverviewTeam;
}

export function ReviewQueue({ selectedTeam }: ReviewQueueProps) {
  const items = REVIEW_ITEMS.filter(
    (item) => selectedTeam === "All teams" || item.team === selectedTeam,
  );

  return (
    <OverviewCard>
      <OverviewCardHeader
        title="Needs your review"
        action={
          <Link
            href="/dashboard/attendance"
            className="text-xs text-blue-600 hover:underline"
          >
            Open All
          </Link>
        }
      />

      <div className="space-y-5">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item.name} className="flex min-w-0 gap-3">
              <span
                className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_COLORS[item.tone]}`}
              >
                {item.initials}
              </span>

              <div className="min-w-0 flex-1">
                <ReviewStatus item={item} />

                <p className="mt-1 truncate text-sm font-semibold">
                  {item.name}
                </p>

                <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No pending reviews for this team.
          </p>
        )}
      </div>
    </OverviewCard>
  );
}
