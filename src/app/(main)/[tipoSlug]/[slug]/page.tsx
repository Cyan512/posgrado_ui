import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { programaService, facultadService, tipoProgramaService } from '@/src/services';
import { ProgramaTabs } from '@/src/components/ProgramaTabs';
import { JsonLd } from '@/src/components/JsonLd';

export async function generateStaticParams() {
  const [tipos, programas] = await Promise.all([
    tipoProgramaService.getAll(),
    programaService.getAll(),
  ]);
  const tipoMap = new Map(tipos.map(t => [t.id, t.slug]));
  return programas
    .filter(p => tipoMap.has(p.tipo_programa_id))
    .map(p => ({ tipoSlug: tipoMap.get(p.tipo_programa_id)!, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tipoSlug: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programa = await programaService.getBySlug(slug);
  if (!programa) return { title: 'No encontrado' };
  return {
    title: programa.nombre,
    description: programa.objetivo_general ?? undefined,
    openGraph: {
      title: programa.nombre,
      description: programa.objetivo_general ?? undefined,
      type: 'article',
    },
  };
}

export default async function ProgramaPage({
  params,
}: {
  params: Promise<{ tipoSlug: string; slug: string }>;
}) {
  const { tipoSlug, slug } = await params;

  const [programa, tipo] = await Promise.all([
    programaService.getBySlug(slug),
    tipoProgramaService.getBySlug(tipoSlug),
  ]);

  if (!programa || !tipo) notFound();

  const [facultad, cursos] = await Promise.all([
    facultadService.getById(programa.facultad_id),
    programaService.getCursosBySlug(slug),
  ]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: programa.nombre,
    description: programa.objetivo_general ?? undefined,
    educationalProgramMode: programa.modalidad === 'Virtual' ? 'distanceLearning' : programa.modalidad === 'Presencial' ? 'inPerson' : 'blended',
    provider: {
      '@type': 'EducationalOrganization',
      name: facultad?.nombre ?? 'Escuela de Posgrado',
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProgramaTabs
        programa={programa}
        tipoSlug={tipoSlug}
        tipoNombre={tipo.nombre}
        facultad={facultad}
        cursos={cursos}
      />
    </>
  );
}
