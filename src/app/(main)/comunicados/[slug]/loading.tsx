import { Skeleton } from '@/src/components/ui/skeleton';

export default function ComunicadoLoading() {
  return (
    <div className="flex flex-col flex-1">
      <div className="relative bg-muted py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Skeleton className="mb-4 h-4 w-64" />
          <Skeleton className="h-10 w-3/4" />
          <div className="mt-3 flex gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl px-4 py-12">
        <Skeleton className="mb-8 h-64 w-full rounded-xl" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
