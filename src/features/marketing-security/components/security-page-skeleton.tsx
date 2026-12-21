import { Container } from "@/components/shared/container";

export function SecurityPageSkeleton() {
  return (
    <div className="animate-pulse">
      <section className="bg-muted/40 py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <div className="mx-auto h-8 w-36 rounded-full bg-muted" />
            <div className="mx-auto h-12 max-w-xl rounded-xl bg-muted" />
            <div className="mx-auto h-12 max-w-2xl rounded-xl bg-muted" />
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="min-h-48 rounded-3xl border border-border bg-card p-6"
              >
                <div className="size-10 rounded-xl bg-muted" />
                <div className="mt-6 h-5 w-3/4 rounded bg-muted" />
                <div className="mt-3 h-4 w-full rounded bg-muted" />
                <div className="mt-2 h-4 w-4/5 rounded bg-muted" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mx-auto h-9 max-w-xs rounded-lg bg-muted" />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="space-y-8 rounded-3xl bg-muted/60 p-8"
              >
                {Array.from({ length: 3 }).map((_, itemIndex) => (
                  <div key={itemIndex} className="flex gap-4">
                    <div className="size-9 shrink-0 rounded-full bg-muted" />
                    <div className="h-5 flex-1 rounded bg-muted" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-5 h-28 rounded-3xl bg-muted/60" />
        </Container>
      </section>
    </div>
  );
}
