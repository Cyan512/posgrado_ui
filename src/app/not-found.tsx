import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <style>{`#app > header, #app > footer { display: none; }`}</style>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-6xl font-bold tracking-tight text-muted-foreground">404</h1>
        <p className="text-lg text-muted-foreground">
          Página no encontrada
        </p>
        <Link
          href="/"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
        >
          Volver al inicio
        </Link>
      </div>
    </>
  );
}
