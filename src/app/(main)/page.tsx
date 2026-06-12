import type { Metadata } from 'next';
import { tipoProgramaService, programaService, comunicadoService } from '@/src/services';
import { HeroSection, TipoGridSection, ComunicadosRecientesSection } from '@/src/components/sections';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Inicio | Posgrado',
};

export default async function Home() {
  const [tipos, programas, recientes] = await Promise.all([
    tipoProgramaService.getAll(),
    programaService.getAll(),
    comunicadoService.getRecientes(3),
  ]);

  const countByTipo = new Map<number, number>();
  for (const p of programas) {
    countByTipo.set(p.tipo_programa_id, (countByTipo.get(p.tipo_programa_id) ?? 0) + 1);
  }

  return (
    <div className="flex flex-col flex-1">
      <HeroSection
        title="Posgrado"
        subtitle="Elige tu camino de especialización"
      />
      <TipoGridSection tipos={tipos} countByTipo={countByTipo} />
      <ComunicadosRecientesSection comunicados={recientes} />
    </div>
  );
}
