import { mockComunicados } from '@/src/data/mockComunicados';
import type { Comunicado } from '@/src/models';

const delay = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));

export async function getAll(): Promise<Comunicado[]> {
  await delay();
  return [...mockComunicados].sort((a, b) =>
    b.fecha_publicacion.localeCompare(a.fecha_publicacion)
  );
}

export async function getBySlug(slug: string): Promise<Comunicado | undefined> {
  await delay();
  return mockComunicados.find(c => c.slug === slug);
}

export async function getRecientes(limit = 3): Promise<Comunicado[]> {
  await delay();
  return [...mockComunicados]
    .sort((a, b) => b.fecha_publicacion.localeCompare(a.fecha_publicacion))
    .slice(0, limit);
}
