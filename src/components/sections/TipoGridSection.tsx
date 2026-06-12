import Link from 'next/link';
import Image from 'next/image';
import type { TipoPrograma } from '@/src/models';
import { ArrowRight } from 'lucide-react';

interface Props {
  tipos: TipoPrograma[];
  countByTipo: Map<number, number>;
}

export function TipoGridSection({ tipos, countByTipo }: Props) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8 py-24">
      <div className="mb-12 text-center">
        <span className="inline-block text-xs font-bold tracking-widest uppercase text-accent mb-3">
          Programas
        </span>
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Explora nuestras especialidades
        </h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Encuentra el programa que se alinee con tus metas profesionales
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {tipos.map(tipo => {
          const count = countByTipo.get(tipo.id) ?? 0;
          return (
            <Link
              key={tipo.id}
              href={`/${tipo.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.15)]"
            >
              {tipo.imagen_card && (
                <Image
                  src={tipo.imagen_card}
                  alt={tipo.nombre}
                  fill
                  className="object-cover opacity-[0.05] transition duration-500 group-hover:opacity-[0.12] group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  unoptimized
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex flex-col items-center gap-4 p-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 text-2xl font-bold text-primary ring-1 ring-primary/10 group-hover:ring-primary/20 group-hover:scale-105 transition-all duration-500">
                  {tipo.nombre.charAt(0)}
                </span>
                <h2 className="font-heading text-lg font-semibold group-hover:text-primary transition-colors duration-300">
                  {tipo.nombre}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {count} programa{count !== 1 ? 's' : ''}
                </p>
                <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                  Ver programas <ArrowRight className="size-3" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
