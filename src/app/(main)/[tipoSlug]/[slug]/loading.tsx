import { Skeleton } from '@/src/components/ui/skeleton';

export default function ProgramaLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
      <div className="flex gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex gap-4 border-b pb-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-28" />
            ))}
          </div>
          <div className="mt-8 space-y-6">
            <Skeleton className="h-6 w-48 rounded-lg" />
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-6 w-48 rounded-lg" />
            <Skeleton className="h-24 w-full rounded-lg" />
          </div>
        </div>
        <div className="hidden lg:block w-80 shrink-0">
          <div className="rounded-2xl border p-5 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="size-9 rounded-lg" />
                <div className="flex-1 space-y-1">
                  <Skeleton className="h-3 w-16 rounded" />
                  <Skeleton className="h-4 w-24 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
