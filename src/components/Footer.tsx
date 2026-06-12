import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t bg-muted/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-12 text-center text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Posgrado. Todos los derechos reservados.</p>

        <nav className="flex gap-4">
          <Link href="/comunicados" className="hover:text-foreground transition">
            Comunicados
          </Link>
        </nav>
      </div>
    </footer>
  );
}
