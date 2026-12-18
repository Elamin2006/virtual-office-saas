import Link from "next/link";

import {
  OverviewCard,
  OverviewCardHeader,
} from "@/features/overview/components/overview-card";

import {
  AVATAR_COLORS,
  OFFICE_MEMBERS,
  type OverviewTeam,
} from "@/features/overview/data/overview-mock-data";

interface OfficePresenceProps {
  selectedTeam: OverviewTeam;
}

export function OfficePresence({ selectedTeam }: OfficePresenceProps) {
  const members = OFFICE_MEMBERS.filter(
    (member) => selectedTeam === "All teams" || member.team === selectedTeam,
  );

  return (
    <OverviewCard>
      <OverviewCardHeader
        title="Live in the office now"
        action={
          <Link
            href="/dashboard/virtual-office"
            className="text-xs text-blue-600 hover:underline"
          >
            Enter office
          </Link>
        }
      />

      <div className="space-y-3">
        {members.length > 0 ? (
          members.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-3 rounded-lg py-1"
            >
              <span
                className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_COLORS[member.tone]}`}
              >
                {member.initials}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{member.name}</p>

                <p className="truncate text-xs text-muted-foreground">
                  {member.location}
                </p>
              </div>

              <span
                aria-label={
                  member.status === "online" ? "Available" : "In a conversation"
                }
                className={`size-2 shrink-0 rounded-full ring-2 ring-background ${
                  member.status === "online" ? "bg-emerald-600" : "bg-amber-700"
                }`}
              />
            </div>
          ))
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No members found for this team.
          </p>
        )}
      </div>
    </OverviewCard>
  );
}
