import { mockFacultades } from '@/src/data/mockData';
import type { Facultad } from '@/src/models';

const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Facultad[]> {
  await delay();
  return mockFacultades;
}

export async function getById(id: number): Promise<Facultad | undefined> {
  await delay();
  return mockFacultades.find(f => f.id === id);
}
