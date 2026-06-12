import Link from 'next/link';
import type { Comunicado } from '@/src/models';
import { ArrowUpRight, ArrowRight, CalendarDays } from 'lucide-react';

interface Props {
  comunicados: Comunicado[];
}

export function ComunicadosRecientesSection({ comunicados }: Props) {
  if (comunicados.length === 0) return null;

  return (
    <section className="bg-secondary/50">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8 py-24">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-accent mb-3">
              Novedades
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Últimos comunicados
            </h2>
          </div>
          <Link
            href="/comunicados"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
          >
            Ver todos
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {comunicados.map((c, i) => (
            <Link
              key={c.id}
              href={`/comunicados/${c.slug}`}
              className="group relative rounded-2xl border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)]"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold tracking-widest uppercase text-accent">
                  {c.tipo}
                </span>
                {i === 0 && (
                  <span className="inline-flex items-center rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-accent">
                    Nuevo
                  </span>
                )}
              </div>
              <h3 className="font-heading text-base font-semibold leading-snug group-hover:text-primary transition-colors duration-300">
                {c.titulo}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {c.resumen}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" />
                {c.fecha_publicacion}
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/comunicados"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Ver todos los comunicados
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
