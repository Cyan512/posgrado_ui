'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/src/components/ui/button';

const HeaderSearch = dynamic(() => import('@/src/components/HeaderSearch').then(m => m.HeaderSearch), {
  ssr: false,
  loading: () => <div className="size-9 rounded-lg border bg-background" />,
});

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
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <Link href="/" className="font-heading text-xl font-bold tracking-tight shrink-0">
          Posgrado
        </Link>

        <nav className="hidden items-center md:flex">
          {links.map(l => {
            const isActive = pathname === l.href || pathname.startsWith(l.href + '/');
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <HeaderSearch />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/comunicados">Admisión</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
