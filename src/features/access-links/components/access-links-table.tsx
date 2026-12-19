"use client";

import { Copy, Link2, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { AccessLink, AccessLinkStatus, AccessLinkType } from "@/features/access-links/data/access-links-mock";

interface AccessLinksTableProps {
  links: AccessLink[];
  onCopy: (link: AccessLink) => void;
  onRevoke: (link: AccessLink) => void;
}

const statusStyles: Record<AccessLinkStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Used: "bg-blue-50 text-blue-700",
  Expired: "bg-amber-50 text-amber-700",
  Revoked: "bg-rose-50 text-rose-700",
};

const filters: Array<"All" | AccessLinkType> = ["All", "Private workspace", "Public guest", "Member invite", "Passwordless"];

export function AccessLinksTable({ links, onCopy, onRevoke }: AccessLinksTableProps) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<(typeof filters)[number]>("All");
  const filteredLinks = useMemo(() => links.filter((link) => {
    const matchesQuery = `${link.url} ${link.destination} ${link.type} ${link.status}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (typeFilter === "All" || link.type === typeFilter);
  }), [links, query, typeFilter]);

  return (
    <section aria-label="Access links" className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search links or destinations" aria-label="Search access links" className="form-control h-10! rounded-lg pl-9 pr-9" />
          {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="size-4" /></button> : null}
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="whitespace-nowrap">Link type</span>
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as (typeof filters)[number])} className="form-control h-10! min-w-40 rounded-lg py-1">
            {filters.map((filter) => <option key={filter} value={filter}>{filter}</option>)}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-muted text-xs font-medium text-muted-foreground">
              <th className="rounded-l-lg px-4 py-3">Link</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Destination</th>
              <th className="px-3 py-3">Expires</th>
              <th className="px-3 py-3">Usage</th>
              <th className="px-3 py-3">Status</th>
              <th className="rounded-r-lg px-3 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLinks.map((link) => (
              <tr key={link.id} className="border-b border-border last:border-0">
                <td className="max-w-56 px-4 py-4">
                  <span className="block truncate font-medium text-foreground" title={link.url}>{link.url.replace("https://", "")}</span>
                </td>
                <td className="px-3 py-4 text-foreground">{link.type}</td>
                <td className="px-3 py-4 text-foreground">{link.destination}</td>
                <td className="px-3 py-4 text-foreground">{link.expiresAt ?? "Never expires"}</td>
                <td className="px-3 py-4 tabular-nums text-foreground">{link.usageLimit === null ? "—" : `${link.usage} / ${link.usageLimit}`}</td>
                <td className="px-3 py-4"><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[link.status]}`}><span className="size-1.5 rounded-full bg-current" />{link.status}</span></td>
                <td className="px-3 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button type="button" onClick={() => onCopy(link)} aria-label={`Copy ${link.destination} link`} title="Copy link" className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground"><Copy className="size-4" /></button>
                    {link.status === "Active" ? <button type="button" onClick={() => onRevoke(link)} className="h-9 rounded-lg border border-border px-3 text-sm text-muted-foreground transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700">Revoke</button> : <span className="w-[68px] text-center text-xs text-muted-foreground">—</span>}
                  </div>
                </td>
              </tr>
            ))}
            {filteredLinks.length === 0 ? <tr><td colSpan={7} className="px-4 py-12 text-center"><div className="mx-auto flex max-w-sm flex-col items-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted"><Link2 className="size-5 text-muted-foreground" /></span><p className="font-medium text-foreground">No links found</p><p className="mt-1 text-sm text-muted-foreground">Try another search term or change the link type filter.</p></div></td></tr> : null}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Showing {filteredLinks.length} of {links.length} links</p>
    </section>
  );
}
