'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { Programa } from '@/src/models';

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
      <div className="mb-8 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Buscar programa..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          className="h-9 flex-1 rounded-lg border bg-background px-3 text-sm outline-none ring-0 transition focus:border-ring focus:ring-3 focus:ring-ring/20 min-w-[200px]"
        />

        <select
          value={facultadFiltro}
          onChange={e => setFacultadFiltro(e.target.value)}
          className="h-9 rounded-lg border bg-background px-3 text-sm outline-none ring-0 transition focus:border-ring focus:ring-3 focus:ring-ring/20"
        >
          <option value="">Todas las facultades</option>
          {facultades.map(f => (
            <option key={f.id} value={f.id}>
              {f.nombre}
            </option>
          ))}
        </select>

        <select
          value={modalidadFiltro}
          onChange={e => setModalidadFiltro(e.target.value)}
          className="h-9 rounded-lg border bg-background px-3 text-sm outline-none ring-0 transition focus:border-ring focus:ring-3 focus:ring-ring/20"
        >
          <option value="">Todas las modalidades</option>
          {modalidades.map(m => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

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
