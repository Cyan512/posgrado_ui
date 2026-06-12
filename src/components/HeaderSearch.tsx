'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { SearchIcon } from 'lucide-react';
import type { Programa, TipoPrograma, Comunicado } from '@/src/models';

export function HeaderSearch() {
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [tipos, setTipos] = useState<TipoPrograma[]>([]);
  const [comunicados, setComunicados] = useState<Comunicado[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const [modProgramas, modTipos, modComunicados] = await Promise.all([
        import('@/src/services/programaService').then(m => m.getAll()),
        import('@/src/services/tipoProgramaService').then(m => m.getAll()),
        import('@/src/services/comunicadoService').then(m => m.getAll()),
      ]);
      setProgramas(modProgramas);
      setTipos(modTipos);
      setComunicados(modComunicados);
    }
    load();
  }, []);

  const tipoMap = useMemo(
    () => new Map(tipos.map(t => [t.id, t.slug])),
    [tipos]
  );

  const filtrados = useMemo(() => {
    if (!busqueda.trim()) return { programas: [] as Programa[], comunicados: [] as Comunicado[] };
    const q = busqueda.toLowerCase();
    return {
      programas: programas.filter(p => p.nombre.toLowerCase().includes(q)),
      comunicados: comunicados.filter(c =>
        c.titulo.toLowerCase().includes(q) || c.resumen.toLowerCase().includes(q)
      ),
    };
  }, [busqueda, programas, comunicados]);

  const total = filtrados.programas.length + filtrados.comunicados.length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setAbierto(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-sm text-muted-foreground transition focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20">
        <SearchIcon className="size-4 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar..."
          value={busqueda}
          onFocus={() => setAbierto(true)}
          onChange={e => {
            setBusqueda(e.target.value);
            setAbierto(true);
          }}
          className="w-[120px] bg-transparent outline-none lg:w-[180px]"
        />
      </div>

      {abierto && busqueda.trim() && (
        <div className="absolute right-0 top-full mt-1 w-80 rounded-xl border bg-card shadow-lg">
          {total === 0 ? (
            <p className="p-4 text-sm text-muted-foreground">Sin resultados</p>
          ) : (
            <div className="max-h-80 overflow-y-auto p-2">
              {filtrados.programas.length > 0 && (
                <div>
                  <p className="px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Programas
                  </p>
                  {filtrados.programas.map(p => (
                    <Link
                      key={p.id}
                      href={`/${tipoMap.get(p.tipo_programa_id) ?? ''}/${p.slug}`}
                      onClick={() => { setAbierto(false); setBusqueda(''); }}
                      className="block rounded-lg px-2 py-1.5 text-sm hover:bg-muted"
                    >
                      {p.nombre}
                    </Link>
                  ))}
                </div>
              )}

              {filtrados.comunicados.length > 0 && (
                <div className="mt-1 border-t pt-1">
                  <p className="px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Comunicados
                  </p>
                  {filtrados.comunicados.map(c => (
                    <Link
                      key={c.id}
                      href={`/comunicados/${c.slug}`}
                      onClick={() => { setAbierto(false); setBusqueda(''); }}
                      className="block rounded-lg px-2 py-1.5 text-sm hover:bg-muted"
                    >
                      {c.titulo}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
