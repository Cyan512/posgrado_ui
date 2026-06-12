import { Skeleton } from '@/src/components/ui/skeleton';

export default function MainLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-4 rounded-2xl border p-8">
            <Skeleton className="size-16 rounded-2xl" />
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
