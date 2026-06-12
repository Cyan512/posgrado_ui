import { Skeleton } from '@/src/components/ui/skeleton';

export default function ComunicadoLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-full rounded" />
        ))}
      </div>
    </div>
  );
}
