import type { Programa } from '@/src/models';
import { mockProgramas, mockProgramasCurso, mockCursos } from '@/src/data/mockData';

export interface IProgramaRepository {
  getAll(): Promise<Programa[]>;
  getBySlug(slug: string): Promise<Programa | undefined>;
  getByTipoId(tipoProgramaId: number): Promise<Programa[]>;
  getByFacultadId(facultadId: number): Promise<Programa[]>;
  getCursosByProgramaId(programaId: number): Promise<Array<import('@/src/models').Curso & { programaCurso: import('@/src/models').ProgramaCurso }>>;
}

export class MockProgramaRepository implements IProgramaRepository {
  async getAll(): Promise<Programa[]> {
    return mockProgramas;
  }

  async getBySlug(slug: string): Promise<Programa | undefined> {
    return mockProgramas.find(p => p.slug === slug);
  }

  async getByTipoId(tipoProgramaId: number): Promise<Programa[]> {
    return mockProgramas.filter(p => p.tipo_programa_id === tipoProgramaId);
  }

  async getByFacultadId(facultadId: number): Promise<Programa[]> {
    return mockProgramas.filter(p => p.facultad_id === facultadId);
  }

  async getCursosByProgramaId(programaId: number) {
    const relaciones = mockProgramasCurso.filter(pc => pc.programa_id === programaId);
    return relaciones.map(rel => {
      const curso = mockCursos.find(c => c.id === rel.curso_id)!;
      return { ...curso, programaCurso: rel };
    });
  }
}
