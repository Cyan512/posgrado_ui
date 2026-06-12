'use client';

import { SearchIcon, FilterIcon } from 'lucide-react';

interface FacultadOption {
  id: number;
  nombre: string;
}

interface Props {
  busqueda: string;
  onBusquedaChange: (value: string) => void;
  facultadFiltro: string;
  onFacultadChange: (value: string) => void;
  modalidadFiltro: string;
  onModalidadChange: (value: string) => void;
  facultades: FacultadOption[];
  modalidades: string[];
}

const inputBase = "h-10 rounded-xl border bg-background px-4 text-sm outline-none ring-0 transition-all duration-200 focus:border-ring focus:ring-3 focus:ring-ring/20";

export function FiltrosSection({
  busqueda,
  onBusquedaChange,
  facultadFiltro,
  onFacultadChange,
  modalidadFiltro,
  onModalidadChange,
  facultades,
  modalidades,
}: Props) {
  return (
    <div className="mb-10 flex flex-wrap gap-3">
      <div className="relative flex-1 min-w-[220px]">
        <SearchIcon className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar programa..."
          value={busqueda}
          onChange={e => onBusquedaChange(e.target.value)}
          className={`${inputBase} w-full pl-10`}
        />
      </div>

      <div className="flex items-center gap-1.5">
        <FilterIcon className="size-4 text-muted-foreground shrink-0" />
        <select
          value={facultadFiltro}
          onChange={e => onFacultadChange(e.target.value)}
          className={`${inputBase} min-w-[180px] cursor-pointer`}
        >
          <option value="">Todas las facultades</option>
          {facultades.map(f => (
            <option key={f.id} value={f.id}>
              {f.nombre}
            </option>
          ))}
        </select>
      </div>

      <select
        value={modalidadFiltro}
        onChange={e => onModalidadChange(e.target.value)}
        className={`${inputBase} min-w-[160px] cursor-pointer`}
      >
        <option value="">Todas las modalidades</option>
        {modalidades.map(m => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
}
