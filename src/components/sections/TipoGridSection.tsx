import Link from 'next/link';
import type { TipoPrograma } from '@/src/models';

interface Props {
  tipos: TipoPrograma[];
  countByTipo: Map<number, number>;
}

export function TipoGridSection({ tipos, countByTipo }: Props) {
  return (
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
  );
}
