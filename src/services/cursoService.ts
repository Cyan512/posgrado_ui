import { MockCursoRepository } from '@/src/repositories';
import type { Curso } from '@/src/models';

const repo = new MockCursoRepository();
const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Curso[]> {
  await delay();
  return repo.getAll();
}

export async function getById(id: number): Promise<Curso | undefined> {
  await delay();
  return repo.getById(id);
}

export async function getByCategoria(categoria: string): Promise<Curso[]> {
  await delay();
  return repo.getByCategoria(categoria);
}
