import { MockComunicadoRepository } from '@/src/repositories';
import type { Comunicado } from '@/src/models';

const repo = new MockComunicadoRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Comunicado[]> {
  await delay();
  return repo.getAll();
}

export async function getBySlug(slug: string): Promise<Comunicado | undefined> {
  await delay();
  return repo.getBySlug(slug);
}

export async function getRecientes(limit = 3): Promise<Comunicado[]> {
  await delay();
  const todos = await repo.getAll();
  return todos.slice(0, limit);
}
