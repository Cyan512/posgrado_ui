import { Skeleton } from '@/src/components/ui/skeleton';

export default function ComunicadosLoading() {
  return (
    <div className="flex flex-col flex-1">
      <div className="w-full bg-muted py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Skeleton className="mb-4 h-4 w-40" />
          <Skeleton className="mt-4 h-10 w-48" />
          <Skeleton className="mt-2 h-5 w-36" />
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl px-4 py-12">
        <div className="mb-8 flex flex-wrap gap-4">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-9 w-44" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border p-5">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="mt-2 h-4 w-full" />
              <div className="mt-3 flex gap-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
