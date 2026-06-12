import type { Curso } from '@/src/models';
import { mockCursos } from '@/src/data/mockData';

export interface ICursoRepository {
  getAll(): Promise<Curso[]>;
  getById(id: number): Promise<Curso | undefined>;
  getByCategoria(categoria: string): Promise<Curso[]>;
}

export class MockCursoRepository implements ICursoRepository {
  async getAll(): Promise<Curso[]> {
    return mockCursos;
  }

  async getById(id: number): Promise<Curso | undefined> {
    return mockCursos.find(c => c.id === id);
  }

  async getByCategoria(categoria: string): Promise<Curso[]> {
    return mockCursos.filter(c => c.categoria === categoria);
  }
}
