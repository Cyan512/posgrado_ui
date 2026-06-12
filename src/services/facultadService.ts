import { MockFacultadRepository } from '@/src/repositories';
import type { Facultad } from '@/src/models';

const repo = new MockFacultadRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Facultad[]> {
  await delay();
  return repo.getAll();
}

export async function getById(id: number): Promise<Facultad | undefined> {
  await delay();
  return repo.getById(id);
}
