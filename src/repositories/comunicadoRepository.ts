import type { Comunicado } from '@/src/models';
import { mockComunicados } from '@/src/data/mockComunicados';

export interface IComunicadoRepository {
  getAll(): Promise<Comunicado[]>;
  getBySlug(slug: string): Promise<Comunicado | undefined>;
}

export class MockComunicadoRepository implements IComunicadoRepository {
  async getAll(): Promise<Comunicado[]> {
    return [...mockComunicados].sort((a, b) =>
      b.fecha_publicacion.localeCompare(a.fecha_publicacion)
    );
  }

  async getBySlug(slug: string): Promise<Comunicado | undefined> {
    return mockComunicados.find(c => c.slug === slug);
  }
}
