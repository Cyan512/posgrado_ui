import { Skeleton } from '@/src/components/ui/skeleton';

export default function HomeLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-20">
      <div className="mb-16 flex flex-col items-center gap-4">
        <Skeleton className="h-12 w-48" />
        <Skeleton className="h-6 w-72" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-3 rounded-xl border p-8">
            <Skeleton className="size-14 rounded-full" />
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
