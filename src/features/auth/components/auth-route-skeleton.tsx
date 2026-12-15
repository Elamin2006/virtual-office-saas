import { Skeleton } from "@/components/ui/skeleton";
import { AuthBrandPanel } from "@/features/auth/components/auth-image-panel";

export function AuthRouteSkeleton() {
  return (
    <div
      className="relative grid min-h-dvh grid-rows-[auto_1fr] bg-neutral-100 text-foreground
      lg:h-dvh lg:grid-cols-[4fr_5fr] lg:grid-rows-1 lg:overflow-hidden"
    >
      <AuthBrandPanel />

      {/* Language switcher placeholder */}
      <div className="absolute inset-e-4 top-3 lg:top-4">
        <Skeleton className="h-9 w-24 rounded-lg" />
      </div>

      <main className="flex min-h-0 min-w-0 flex-col justify-center px-5 sm:px-8 lg:overflow-y-auto lg:px-0">
        <div className="mx-auto flex w-full max-w-155.25 flex-col gap-5 lg:max-w-200 lg:ps-16 lg:pe-12 xl:ps-23 xl:pe-20">
          {/* Heading */}
          <Skeleton className="h-10 w-48" />

          {/* Description */}
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-full max-w-95" />
            <Skeleton className="h-4 w-3/4 max-w-80" />
          </div>

          {/* Email field */}
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>

          {/* Password field */}
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>

          {/* Submit button */}
          <Skeleton className="mt-2 h-12 w-full rounded-lg" />
        </div>
      </main>
    </div>
  );
}
