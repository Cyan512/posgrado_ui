import type { ProgramaCurso } from '@/src/models';
import { mockProgramasCurso } from '@/src/data/mockData';

export interface IProgramaCursoRepository {
  getByProgramaId(programaId: number): Promise<ProgramaCurso[]>;
}

export class MockProgramaCursoRepository implements IProgramaCursoRepository {
  async getByProgramaId(programaId: number): Promise<ProgramaCurso[]> {
    return mockProgramasCurso.filter(pc => pc.programa_id === programaId);
  }
}
