import { mockProgramas, mockProgramasCurso, mockCursos } from '@/src/data/mockData';
import type { Programa, Curso } from '@/src/models';

const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Programa[]> {
  await delay();
  return mockProgramas;
}

export async function getBySlug(slug: string): Promise<Programa | undefined> {
  await delay();
  return mockProgramas.find(p => p.slug === slug);
}

export async function getByTipoSlug(tipoSlug: string): Promise<Programa[]> {
  await delay();

  const tipoSlugMap: Record<string, number> = {
    maestria: 1,
    doctorado: 2,
    'residentado-medico': 3,
    'segundas-especialidades': 4,
  };

  const tipoProgramaId = tipoSlugMap[tipoSlug];
  if (!tipoProgramaId) return [];

  return mockProgramas.filter(p => p.tipo_programa_id === tipoProgramaId);
}

export async function getByFacultadId(facultadId: number): Promise<Programa[]> {
  await delay();
  return mockProgramas.filter(p => p.facultad_id === facultadId);
}

export async function getCursosBySlug(slug: string): Promise<(Curso & { programaCurso: typeof mockProgramasCurso[number] })[]> {
  await delay();

  const programa = mockProgramas.find(p => p.slug === slug);
  if (!programa) return [];

  const relaciones = mockProgramasCurso.filter(pc => pc.programa_id === programa.id);

  return relaciones.map(rel => {
    const curso = mockCursos.find(c => c.id === rel.curso_id)!;
    return { ...curso, programaCurso: rel };
  });
}
