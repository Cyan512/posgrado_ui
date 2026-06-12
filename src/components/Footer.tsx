import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { label: 'Maestría', href: '/maestria' },
  { label: 'Doctorado', href: '/doctorado' },
  { label: 'Residentado Médico', href: '/residentado-medico' },
  { label: 'Segundas Especialidades', href: '/segundas-especialidades' },
  { label: 'Comunicados', href: '/comunicados' },
];

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-heading text-lg font-semibold mb-3">Posgrado</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Formando profesionales líderes a través de programas de excelencia académica.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-accent mb-4">
              Programas
            </h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 w-fit"
                >
                  {l.label}
                  <ArrowUpRight className="size-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 transition-all" />
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-accent mb-4">
              Contacto
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Escuela de Posgrado<br />
              Universidad Nacional
            </p>
          </div>
        </div>

        <div className="border-t py-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Posgrado. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
