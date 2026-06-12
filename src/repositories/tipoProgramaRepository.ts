import type { TipoPrograma } from '@/src/models';
import { mockTiposPrograma } from '@/src/data/mockData';

export interface ITipoProgramaRepository {
  getAll(): Promise<TipoPrograma[]>;
  getBySlug(slug: string): Promise<TipoPrograma | undefined>;
}

export class MockTipoProgramaRepository implements ITipoProgramaRepository {
  async getAll(): Promise<TipoPrograma[]> {
    return mockTiposPrograma;
  }

  async getBySlug(slug: string): Promise<TipoPrograma | undefined> {
    return mockTiposPrograma.find(t => t.slug === slug);
  }
}
