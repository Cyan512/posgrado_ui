'use client';

import { SearchIcon } from 'lucide-react';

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

const inputClasses = "h-9 flex-1 rounded-lg border bg-background px-3 text-sm outline-none ring-0 transition focus:border-ring focus:ring-3 focus:ring-ring/20 min-w-[200px]";
const selectClasses = "h-9 rounded-lg border bg-background px-3 text-sm outline-none ring-0 transition focus:border-ring focus:ring-3 focus:ring-ring/20";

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
    <div className="mb-8 flex flex-wrap gap-4">
      <div className="relative flex-1 min-w-[200px]">
        <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar programa..."
          value={busqueda}
          onChange={e => onBusquedaChange(e.target.value)}
          className={`${inputClasses} pl-8`}
        />
      </div>

      <select
        value={facultadFiltro}
        onChange={e => onFacultadChange(e.target.value)}
        className={selectClasses}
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
        onChange={e => onModalidadChange(e.target.value)}
        className={selectClasses}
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
