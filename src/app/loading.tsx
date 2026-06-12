import { Skeleton } from '@/src/components/ui/skeleton';

export default function HomeLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8 py-16">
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
