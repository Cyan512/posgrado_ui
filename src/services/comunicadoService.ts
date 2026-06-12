import { cache } from 'react';
import { MockComunicadoRepository } from '@/src/repositories';
import type { Comunicado } from '@/src/models';

const repo = new MockComunicadoRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export const getAll = cache(async (): Promise<Comunicado[]> => {
  await delay();
  return repo.getAll();
});

export const getBySlug = cache(async (slug: string): Promise<Comunicado | undefined> => {
  await delay();
  return repo.getBySlug(slug);
});

export const getRecientes = cache(async (limit = 3): Promise<Comunicado[]> => {
  await delay();
  const todos = await repo.getAll();
  return todos.slice(0, limit);
});
