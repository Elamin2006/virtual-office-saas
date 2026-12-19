import { INITIAL_REVOKED_LINK_COUNT, type AccessLink } from "@/features/access-links/data/access-links-mock";

interface AccessLinkStatsProps {
  links: AccessLink[];
}

export function AccessLinkStats({ links }: AccessLinkStatsProps) {
  const active = links.filter((link) => link.status === "Active").length;
  const revoked = INITIAL_REVOKED_LINK_COUNT + links.filter((link) => link.status === "Revoked").length;
  const guests = links
    .filter((link) => link.type === "Public guest")
    .reduce((total, link) => total + link.usage, 0);

  const stats = [
    { label: "Active links", value: active },
    { label: "Guests this month", value: guests },
    { label: "Revoked links", value: revoked },
  ];

  return (
    <section aria-label="Access link statistics" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <article key={stat.label} className="min-h-24 rounded-2xl border border-border bg-card px-5 py-4 sm:px-6">
          <p className="body-sm-regular text-muted-foreground">{stat.label}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{stat.value}</p>
        </article>
      ))}
    </section>
  );
}
