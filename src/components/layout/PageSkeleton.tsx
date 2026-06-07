import { Skeleton } from "@/components/ui/skeleton";

interface PageSkeletonProps {
  type?: "detail" | "list" | "grid";
}

export function PageSkeleton({ type = "detail" }: PageSkeletonProps) {
  if (type === "list") {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12 space-y-6 animate-pulse">
        <div className="space-y-2">
          <div className="h-4 w-24 bg-muted rounded-full" />
          <div className="h-10 w-96 bg-muted rounded-2xl" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-4 p-4 border rounded-3xl bg-card">
              <div className="w-16 h-16 rounded-2xl bg-muted shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-muted rounded w-1/4" />
                <div className="h-3 bg-muted rounded w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "grid") {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12 space-y-8 animate-pulse">
        <div className="space-y-2">
          <div className="h-4 w-24 bg-muted rounded-full" />
          <div className="h-10 w-96 bg-muted rounded-2xl" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-3xl border bg-card overflow-hidden">
              <div className="aspect-[4/3] bg-muted" />
              <div className="p-6 space-y-4">
                <div className="h-5 bg-muted rounded-full w-1/3" />
                <div className="h-7 bg-muted rounded-2xl w-3/4" />
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-2/3" />
                <div className="pt-4 flex gap-2">
                  <div className="h-9 bg-muted rounded-full flex-1" />
                  <div className="h-9 bg-muted rounded-full flex-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 space-y-8 animate-pulse">
      {/* Eyebrow / breadcrumb */}
      <div className="h-4 w-28 bg-muted rounded-full" />
      {/* Title */}
      <div className="space-y-3">
        <div className="h-10 sm:h-12 bg-muted rounded-2xl w-full" />
        <div className="h-10 sm:h-12 bg-muted rounded-2xl w-2/3" />
      </div>
      {/* Meta info */}
      <div className="flex gap-4">
        <div className="h-4 w-24 bg-muted rounded-full" />
        <div className="h-4 w-24 bg-muted rounded-full" />
      </div>
      {/* Featured image */}
      <div className="w-full aspect-[16/9] bg-muted rounded-3xl" />
      {/* Content paragraphs */}
      <div className="space-y-4 max-w-3xl">
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-11/12" />
        <div className="h-4 bg-muted rounded w-4/5" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-9/12" />
      </div>
    </div>
  );
}
