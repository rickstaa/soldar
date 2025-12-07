import { Skeleton } from "@/components/ui/Skeleton";

export function SolutionCardSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid content-start items-start gap-x-6 gap-y-5 sm:min-h-[320px] lg:min-h-[610px] md:grid-cols-3 md:gap-x-8 md:gap-y-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={`solution-skeleton-${idx}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="mb-3 flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full bg-white/12" />
            <Skeleton className="h-6 w-24 rounded-full bg-white/12" />
          </div>
          <Skeleton className="mb-2 h-5 w-4/5 bg-white/12" />
          <Skeleton className="mb-4 h-10 w-full bg-white/10" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full bg-white/10" />
            <Skeleton className="h-4 w-3/4 bg-white/10" />
          </div>
          <Skeleton className="mt-4 h-9 w-full rounded-lg bg-white/12" />
        </div>
      ))}
    </div>
  );
}
