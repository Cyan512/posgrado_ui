import type { Metadata } from 'next';
import Link from 'next/link';
import { tipoProgramaService, programaService, comunicadoService } from '@/src/services';

export const metadata: Metadata = {
  title: 'Inicio | Posgrado',
};

export default async function Home() {
  const [tipos, programas, recientes] = await Promise.all([
    tipoProgramaService.getAll(),
    programaService.getAll(),
    comunicadoService.getRecientes(3),
  ]);

  const countByTipo = new Map<number, number>();
  for (const p of programas) {
    countByTipo.set(p.tipo_programa_id, (countByTipo.get(p.tipo_programa_id) ?? 0) + 1);
  }

  return (
    <div className="flex flex-col flex-1">
      <section className="relative w-full bg-gradient-to-r from-black/85 via-black/75 to-primary/40 py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Posgrado
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Elige tu camino de especialización
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8 py-24">

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tipos.map(tipo => {
            const count = countByTipo.get(tipo.id) ?? 0;
            return (
              <Link
                key={tipo.id}
                href={`/${tipo.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-lg"
              >
                {tipo.imagen_card && (
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-[0.07] transition group-hover:opacity-[0.12]"
                    style={{ backgroundImage: `url(${tipo.imagen_card})` }}
                  />
                )}
                <div className="relative flex flex-col items-center gap-3 p-8 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                    {tipo.nombre.charAt(0)}
                  </span>
                  <h2 className="font-heading text-lg font-semibold">{tipo.nombre}</h2>
                  <p className="text-sm text-muted-foreground">
                    {count} programa{count !== 1 ? 's' : ''}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {recientes.length > 0 && (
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
            {recientes.map(c => (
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
      )}
    </div>
  );
}
