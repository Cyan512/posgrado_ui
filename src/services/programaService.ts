import { MockProgramaRepository, MockTipoProgramaRepository } from '@/src/repositories';
import type { Programa, Curso } from '@/src/models';

const programaRepo = new MockProgramaRepository();
const tipoRepo = new MockTipoProgramaRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Programa[]> {
  await delay();
  return programaRepo.getAll();
}

export async function getBySlug(slug: string): Promise<Programa | undefined> {
  await delay();
  return programaRepo.getBySlug(slug);
}

export async function getByTipoSlug(tipoSlug: string): Promise<Programa[]> {
  await delay();
  const tipo = await tipoRepo.getBySlug(tipoSlug);
  if (!tipo) return [];
  return programaRepo.getByTipoId(tipo.id);
}

export async function getByFacultadId(facultadId: number): Promise<Programa[]> {
  await delay();
  return programaRepo.getByFacultadId(facultadId);
}

export async function getCursosBySlug(slug: string): Promise<(Curso & { programaCurso: { semestre: string; costo_matricula: number; numero_matriculas: number; costo_cuota: number; numero_cuotas: number } })[]> {
  await delay();
  const programa = await programaRepo.getBySlug(slug);
  if (!programa) return [];
  return programaRepo.getCursosByProgramaId(programa.id);
}
