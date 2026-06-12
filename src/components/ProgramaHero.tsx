import Image from 'next/image';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';
import type { Programa, Facultad } from '@/src/models';

interface Props {
  programa: Programa;
  tipoSlug: string;
  tipoNombre: string;
  facultad: Facultad | undefined;
}

export function ProgramaHero({ programa, tipoSlug, tipoNombre, facultad }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-black/90 via-black/80 to-primary/50">
      {programa.imagen && (
        <Image
          src={programa.imagen}
          alt={programa.nombre}
          fill
          className="object-cover opacity-20 scale-105"
          sizes="100vw"
          priority
          unoptimized
        />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-20">
        <BreadcrumbNav light items={[
          { label: 'Inicio', href: '/' },
          { label: tipoNombre, href: `/${tipoSlug}` },
          { label: programa.nombre },
        ]} />

        <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mt-6">
          {programa.nombre}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-accent" />
            {tipoNombre}
          </span>
          <span className="text-white/20">/</span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-accent" />
            {facultad?.nombre ?? 'Sin facultad'}
          </span>
          <span className="text-white/20">/</span>
          <span>{programa.modalidad}</span>
          {programa.convocatoria && (
            <>
              <span className="text-white/20">/</span>
              <span className="text-xs font-bold tracking-widest uppercase text-accent">
                Convocatoria abierta
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
