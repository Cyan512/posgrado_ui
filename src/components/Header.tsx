'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeaderSearch } from '@/src/components/HeaderSearch';
import { Button } from '@/src/components/ui/button';

const links = [
  { label: 'Maestría', href: '/maestria' },
  { label: 'Doctorado', href: '/doctorado' },
  { label: 'Residentado Médico', href: '/residentado-medico' },
  { label: 'Segundas Especialidades', href: '/segundas-especialidades' },
  { label: 'Comunicados', href: '/comunicados' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-lg font-bold tracking-tight shrink-0">
          Posgrado
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                pathname === l.href || pathname.startsWith(l.href + '/')
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <HeaderSearch />

        <Button asChild size="sm" className="hidden md:inline-flex">
          <Link href="/comunicados">Admisión</Link>
        </Button>
      </div>
    </header>
  );
}
