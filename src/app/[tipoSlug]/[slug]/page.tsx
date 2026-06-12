import { notFound } from 'next/navigation';
import { programaService, facultadService, tipoProgramaService } from '@/src/services';
import { ProgramaTabs } from '@/src/components/ProgramaTabs';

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

  return (
    <ProgramaTabs
      programa={programa}
      tipoSlug={tipoSlug}
      tipoNombre={tipo.nombre}
      facultad={facultad}
      cursos={cursos}
    />
  );
}
