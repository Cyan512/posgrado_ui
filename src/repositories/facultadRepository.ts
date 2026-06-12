import type { Facultad } from '@/src/models';
import { mockFacultades } from '@/src/data/mockData';

export interface IFacultadRepository {
  getAll(): Promise<Facultad[]>;
  getById(id: number): Promise<Facultad | undefined>;
}

export class MockFacultadRepository implements IFacultadRepository {
  async getAll(): Promise<Facultad[]> {
    return mockFacultades;
  }

  async getById(id: number): Promise<Facultad | undefined> {
    return mockFacultades.find(f => f.id === id);
  }
}
