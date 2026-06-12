import { Skeleton } from '@/src/components/ui/skeleton';

export default function TipoLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col overflow-hidden rounded-2xl border">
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
  );
}
