'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Programa } from '@/src/models';
import { FiltrosSection } from '@/src/components/FiltrosSection';
import { Building2, ArrowRight } from 'lucide-react';

interface Props {
  programas: Programa[];
  tipoSlug: string;
  tipoNombre: string;
  facultadMap: Map<number, string>;
}

export function ProgramaGrid({ programas, tipoSlug, tipoNombre, facultadMap }: Props) {
  const [busqueda, setBusqueda] = useState('');
  const [facultadFiltro, setFacultadFiltro] = useState('');
  const [modalidadFiltro, setModalidadFiltro] = useState('');

  const modalidades = useMemo(
    () => [...new Set(programas.map(p => p.modalidad))].sort(),
    [programas]
  );

  const facultades = useMemo(
    () =>
      [...new Set(programas.map(p => p.facultad_id))]
        .map(id => ({ id, nombre: facultadMap.get(id) ?? '' }))
        .sort((a, b) => a.nombre.localeCompare(b.nombre)),
    [programas, facultadMap]
  );

  const filtrados = useMemo(
    () =>
      programas.filter(p => {
        if (busqueda && !p.nombre.toLowerCase().includes(busqueda.toLowerCase())) return false;
        if (facultadFiltro && p.facultad_id !== Number(facultadFiltro)) return false;
        if (modalidadFiltro && p.modalidad !== modalidadFiltro) return false;
        return true;
      }),
    [programas, busqueda, facultadFiltro, modalidadFiltro]
  );

  return (
    <>
      <FiltrosSection
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        facultadFiltro={facultadFiltro}
        onFacultadChange={setFacultadFiltro}
        modalidadFiltro={modalidadFiltro}
        onModalidadChange={setModalidadFiltro}
        facultades={facultades}
        modalidades={modalidades}
      />

      {filtrados.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No se encontraron programas con esos filtros.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map(programa => (
            <Link
              key={programa.id}
              href={`/${tipoSlug}/${programa.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)]"
            >
              <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                {programa.imagen ? (
                  <>
                    <Image
                      src={programa.imagen}
                      alt={programa.nombre}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </>
                ) : (
                  <span className="text-5xl font-bold text-muted-foreground/20">
                    {tipoNombre.charAt(0)}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-heading text-base font-semibold leading-snug group-hover:text-primary transition-colors duration-300">
                    {programa.nombre}
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="size-3.5 shrink-0" />
                  <span className="truncate">{facultadMap.get(programa.facultad_id) ?? 'Sin facultad'}</span>
                </div>

                <div className="flex items-center justify-between mt-auto pt-2">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-accent">
                    {programa.modalidad}
                  </span>

                  {programa.convocatoria && (
                    <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-accent">
                      Convocatoria
                    </span>
                  )}
                </div>

                <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0">
                  Ver detalle <ArrowRight className="size-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
