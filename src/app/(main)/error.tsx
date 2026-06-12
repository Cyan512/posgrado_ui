'use client';

import { useEffect } from 'react';

export default function MainError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-muted-foreground">
        Algo salió mal
      </h1>
      <p className="text-muted-foreground">
        Ocurrió un error inesperado. Intenta de nuevo.
      </p>
      <button
        onClick={() => reset()}
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
      >
        Reintentar
      </button>
    </div>
  );
}
