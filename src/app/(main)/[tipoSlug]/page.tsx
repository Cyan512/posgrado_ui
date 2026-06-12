import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { tipoProgramaService, programaService, facultadService } from '@/src/services';
import { ProgramaGrid } from '@/src/components/ProgramaGrid';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tipoSlug: string }>;
}): Promise<Metadata> {
  const { tipoSlug } = await params;
  const tipo = await tipoProgramaService.getBySlug(tipoSlug);
  if (!tipo) return { title: 'No encontrado' };
  return {
    title: `${tipo.nombre} | Posgrado`,
    description: `Programas de ${tipo.nombre} disponibles en Posgrado.`,
  };
}

export async function generateStaticParams() {
  const tipos = await tipoProgramaService.getAll();
  return tipos.map(t => ({ tipoSlug: t.slug }));
}

export default async function TipoPage({
  params,
}: {
  params: Promise<{ tipoSlug: string }>;
}) {
  const { tipoSlug } = await params;

  const [tipo, programas, facultades] = await Promise.all([
    tipoProgramaService.getBySlug(tipoSlug),
    programaService.getByTipoSlug(tipoSlug),
    facultadService.getAll(),
  ]);

  if (!tipo) notFound();

  const facultadMap = new Map(facultades.map(f => [f.id, f.nombre]));

  return (
    <div className="flex flex-col flex-1">
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-black/90 via-black/80 to-primary/50 min-h-[40vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">
          <BreadcrumbNav light items={[
            { label: 'Inicio', href: '/' },
            { label: tipo.nombre },
          ]} />
          <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-white">{tipo.nombre}</h1>
          <p className="mt-2 text-lg text-white/80">
            {programas.length} programa{programas.length !== 1 ? 's' : ''} disponible{programas.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
        <ProgramaGrid
          programas={programas}
          tipoSlug={tipoSlug}
          tipoNombre={tipo.nombre}
          facultadMap={facultadMap}
        />
      </section>
    </div>
  );
}
