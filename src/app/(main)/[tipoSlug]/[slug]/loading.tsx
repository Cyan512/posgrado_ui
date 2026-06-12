import { Skeleton } from '@/src/components/ui/skeleton';

export default function ProgramaLoading() {
  return (
    <div className="flex flex-col flex-1">
      <div className="relative bg-muted py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Skeleton className="mb-4 h-4 w-64" />
          <Skeleton className="h-10 w-3/4" />
          <div className="mt-3 flex gap-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl px-4 py-8">
        <div className="flex gap-4 border-b pb-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-28" />
          ))}
        </div>
        <div className="mt-8 space-y-6">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}
