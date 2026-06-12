import { cache } from 'react';
import { MockFacultadRepository } from '@/src/repositories';
import type { Facultad } from '@/src/models';

const repo = new MockFacultadRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export const getAll = cache(async (): Promise<Facultad[]> => {
  await delay();
  return repo.getAll();
});

export const getById = cache(async (id: number): Promise<Facultad | undefined> => {
  await delay();
  return repo.getById(id);
});
