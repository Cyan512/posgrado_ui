import { mockCursos } from '@/src/data/mockData';
import type { Curso } from '@/src/models';

const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Curso[]> {
  await delay();
  return mockCursos;
}

export async function getById(id: number): Promise<Curso | undefined> {
  await delay();
  return mockCursos.find(c => c.id === id);
}

export async function getByCategoria(categoria: string): Promise<Curso[]> {
  await delay();
  return mockCursos.filter(c => c.categoria === categoria);
}
