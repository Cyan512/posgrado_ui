import Link from 'next/link';
import type { Comunicado } from '@/src/models';

interface Props {
  comunicados: Comunicado[];
}

export function ComunicadosRecientesSection({ comunicados }: Props) {
  if (comunicados.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8 pb-24">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold tracking-tight">Últimos comunicados</h2>
        <Link
          href="/comunicados"
          className="text-sm font-medium text-primary hover:underline"
        >
          Ver todos
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {comunicados.map(c => (
          <Link
            key={c.id}
            href={`/comunicados/${c.slug}`}
            className="rounded-xl border bg-card p-5 transition-all duration-300 hover:shadow-lg"
          >
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-accent">
              {c.tipo}
            </span>
            <h3 className="font-heading mt-2 text-sm font-semibold leading-snug">{c.titulo}</h3>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {c.resumen}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">{c.fecha_publicacion}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
