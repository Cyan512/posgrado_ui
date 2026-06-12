import { MockProgramaCursoRepository } from '@/src/repositories';
import type { ProgramaCurso } from '@/src/models';

const repo = new MockProgramaCursoRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getByProgramaId(programaId: number): Promise<ProgramaCurso[]> {
  await delay();
  return repo.getByProgramaId(programaId);
}
