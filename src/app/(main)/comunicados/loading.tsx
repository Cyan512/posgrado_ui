import { Skeleton } from '@/src/components/ui/skeleton';

export default function ComunicadosLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
      <div className="space-y-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-2xl border p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <Skeleton className="h-4 w-20 rounded" />
                <Skeleton className="h-5 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-full rounded" />
                <div className="flex gap-3">
                  <Skeleton className="h-3 w-24 rounded" />
                </div>
              </div>
              <Skeleton className="hidden sm:block size-20 rounded-xl shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
