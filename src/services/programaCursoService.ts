import { mockProgramasCurso } from '@/src/data/mockData';
import type { ProgramaCurso } from '@/src/models';

const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getByProgramaId(programaId: number): Promise<ProgramaCurso[]> {
  await delay();
  return mockProgramasCurso.filter(pc => pc.programa_id === programaId);
}
