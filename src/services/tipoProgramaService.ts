import { mockTiposPrograma } from '@/src/data/mockData';
import type { TipoPrograma } from '@/src/models';

const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<TipoPrograma[]> {
  await delay();
  return mockTiposPrograma;
}

export async function getBySlug(slug: string): Promise<TipoPrograma | undefined> {
  await delay();
  return mockTiposPrograma.find(t => t.slug === slug);
}
