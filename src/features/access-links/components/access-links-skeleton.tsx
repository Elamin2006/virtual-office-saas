import { Skeleton } from "@/components/ui/skeleton";

export function AccessLinksSkeleton() {
  return <div aria-label="Loading access links" aria-busy="true" className="flex w-full flex-col gap-5"><div className="flex items-center justify-between"><div className="space-y-2"><Skeleton className="h-8 w-44" /><Skeleton className="h-4 w-72 max-w-full" /></div><Skeleton className="h-10 w-36 rounded-lg" /></div><div className="grid gap-3 sm:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="rounded-2xl border border-border bg-card p-5"><Skeleton className="h-4 w-28" /><Skeleton className="mt-3 h-8 w-12" /></div>)}</div><div className="rounded-2xl border border-border bg-card p-5"><Skeleton className="h-10 w-full" />{[1, 2, 3, 4, 5].map((item) => <Skeleton key={item} className="mt-4 h-12 w-full" />)}</div></div>;
}
