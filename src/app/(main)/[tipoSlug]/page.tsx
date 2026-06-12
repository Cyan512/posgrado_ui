import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { tipoProgramaService, programaService, facultadService } from '@/src/services';
import { ProgramaGrid } from '@/src/components/ProgramaGrid';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';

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
      <section className="w-full bg-muted py-16">
        <div className="mx-auto max-w-6xl px-4">
          <BreadcrumbNav items={[
            { label: 'Inicio', href: '/' },
            { label: tipo.nombre },
          ]} />
          <h1 className="mt-4 text-4xl font-bold tracking-tight">{tipo.nombre}</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {programas.length} programa{programas.length !== 1 ? 's' : ''} disponible{programas.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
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
