import { MockTipoProgramaRepository } from '@/src/repositories';
import type { TipoPrograma } from '@/src/models';

const repo = new MockTipoProgramaRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<TipoPrograma[]> {
  await delay();
  return repo.getAll();
}

export async function getBySlug(slug: string): Promise<TipoPrograma | undefined> {
  await delay();
  return repo.getBySlug(slug);
}
