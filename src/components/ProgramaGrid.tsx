'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { Programa } from '@/src/models';
import { FiltrosSection } from '@/src/components/FiltrosSection';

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
        <p className="py-12 text-center text-muted-foreground">
          No se encontraron programas con esos filtros.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map(programa => (
            <Link
              key={programa.id}
              href={`/${tipoSlug}/${programa.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex aspect-[16/9] items-center justify-center bg-muted">
                {programa.imagen ? (
                  <div
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${programa.imagen})` }}
                  />
                ) : (
                  <span className="text-4xl text-muted-foreground/40">
                    {tipoNombre.charAt(0)}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-2 p-5">
                <h2 className="font-heading text-lg font-semibold leading-snug group-hover:text-primary">
                  {programa.nombre}
                </h2>

                <p className="text-sm text-muted-foreground">
                  {facultadMap.get(programa.facultad_id) ?? 'Sin facultad'}
                </p>

                <p className="text-xs font-bold tracking-widest uppercase text-accent">{programa.modalidad}</p>

                {programa.convocatoria && (
                  <span className="mt-auto w-fit text-xs font-bold tracking-widest uppercase text-accent">
                    Convocatoria abierta
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
