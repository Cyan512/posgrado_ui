'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SearchIcon, CalendarDays, ArrowUpRight } from 'lucide-react';
import type { Comunicado } from '@/src/models';

interface Props {
  comunicados: Comunicado[];
}

const inputBase = "h-10 rounded-xl border bg-background px-4 text-sm outline-none ring-0 transition-all duration-200 focus:border-ring focus:ring-3 focus:ring-ring/20";

export function ComunicadosList({ comunicados }: Props) {
  const [busqueda, setBusqueda] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState('');

  const tipos = useMemo(
    () => [...new Set(comunicados.map(c => c.tipo))].sort(),
    [comunicados]
  );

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
      <div className="mb-10 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <SearchIcon className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar comunicado..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            className={`${inputBase} w-full pl-10`}
          />
        </div>

        <select
          value={tipoFiltro}
          onChange={e => setTipoFiltro(e.target.value)}
          className={`${inputBase} min-w-[160px] cursor-pointer`}
        >
          <option value="">Todos los tipos</option>
          {tipos.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {filtrados.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No se encontraron comunicados.
        </p>
      ) : (
        <div className="space-y-5">
          {filtrados.map(comunicado => (
            <Link
              key={comunicado.id}
              href={`/comunicados/${comunicado.slug}`}
              className="group relative block rounded-2xl border bg-card p-6 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_-8px_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-accent">
                      {comunicado.tipo}
                    </span>
                  </div>
                  <h2 className="font-heading text-lg font-semibold leading-snug group-hover:text-primary transition-colors duration-300">
                    {comunicado.titulo}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {comunicado.resumen}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="size-3.5" />
                      {comunicado.fecha_publicacion}
                    </span>
                  </div>
                </div>
                {comunicado.imagen && (
                  <div className="hidden sm:block size-20 shrink-0 overflow-hidden rounded-xl relative">
                    <Image
                      src={comunicado.imagen}
                      alt={comunicado.titulo}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="80px"
                      unoptimized
                    />
                  </div>
                )}
                <ArrowUpRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0 shrink-0 mt-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
