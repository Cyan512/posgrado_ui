import { Skeleton } from '@/src/components/ui/skeleton';

export default function TipoLoading() {
  return (
    <div className="flex flex-col flex-1">
      <div className="w-full bg-muted py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Skeleton className="mb-4 h-4 w-40" />
          <Skeleton className="mt-4 h-10 w-48" />
          <Skeleton className="mt-2 h-5 w-36" />
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="mb-8 flex flex-wrap gap-4">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-9 w-44" />
          <Skeleton className="h-9 w-44" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col overflow-hidden rounded-xl border">
              <Skeleton className="aspect-[16/9] w-full" />
              <div className="flex flex-col gap-2 p-5">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
