'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { SearchIcon } from 'lucide-react';
import type { Comunicado } from '@/src/models';

interface Props {
  comunicados: Comunicado[];
}

export function ComunicadosList({ comunicados }: Props) {
  const [busqueda, setBusqueda] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState('');

  const tipos = useMemo(
    () => [...new Set(comunicados.map(c => c.tipo))].sort(),
    [comunicados]
  );

  const inputClasses = "h-9 rounded-lg border bg-background px-3 text-sm outline-none ring-0 transition focus:border-ring focus:ring-3 focus:ring-ring/20";

  const filtrados = useMemo(
    () =>
      comunicados.filter(c => {
        if (busqueda && !c.titulo.toLowerCase().includes(busqueda.toLowerCase())) return false;
        if (tipoFiltro && c.tipo !== tipoFiltro) return false;
        return true;
      }),
    [comunicados, busqueda, tipoFiltro]
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar comunicado..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            className={`${inputClasses} w-full pl-8`}
          />
        </div>

        <select
          value={tipoFiltro}
          onChange={e => setTipoFiltro(e.target.value)}
          className={inputClasses}
        >
          <option value="">Todos los tipos</option>
          {tipos.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {filtrados.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No se encontraron comunicados.
        </p>
      ) : (
        <div className="space-y-4">
          {filtrados.map(comunicado => (
            <Link
              key={comunicado.id}
              href={`/comunicados/${comunicado.slug}`}
              className="block rounded-xl border bg-card p-5 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="font-heading text-lg font-semibold leading-snug group-hover:text-primary">
                    {comunicado.titulo}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {comunicado.resumen}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{comunicado.fecha_publicacion}</span>
                    <span className="text-xs font-bold tracking-widest uppercase text-accent">
                      {comunicado.tipo}
                    </span>
                  </div>
                </div>
                {comunicado.imagen && (
                  <div
                    className="hidden h-16 w-24 shrink-0 rounded-lg bg-cover bg-center sm:block"
                    style={{ backgroundImage: `url(${comunicado.imagen})` }}
                  />
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
