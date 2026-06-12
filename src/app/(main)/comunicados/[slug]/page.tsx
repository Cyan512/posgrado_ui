import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { comunicadoService } from '@/src/services';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comunicado = await comunicadoService.getBySlug(slug);
  if (!comunicado) return { title: 'No encontrado' };
  return {
    title: `${comunicado.titulo} | Posgrado`,
    description: comunicado.resumen,
  };
}

export default async function ComunicadoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comunicado = await comunicadoService.getBySlug(slug);

  if (!comunicado) notFound();

  return (
    <div className="flex flex-col flex-1">
      <section className="relative bg-muted">
        {comunicado.imagen && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${comunicado.imagen})` }}
          />
        )}
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-16">
          <BreadcrumbNav items={[
            { label: 'Inicio', href: '/' },
            { label: 'Comunicados', href: '/comunicados' },
            { label: comunicado.titulo },
          ]} />
          <h1 className="font-heading mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {comunicado.titulo}
          </h1>
          <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
            <span>{comunicado.fecha_publicacion}</span>
            <span className="text-xs font-bold tracking-widest uppercase text-accent">
              {comunicado.tipo}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
        {comunicado.imagen && (
          <div
            className="mb-8 h-64 w-full rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${comunicado.imagen})` }}
          />
        )}
        <hr className="border-border mb-8" />
        <div className="prose prose-sm max-w-none text-muted-foreground">
          {comunicado.contenido.split('\n').map((parrafo, i) => (
            <p key={i} className="mb-4 leading-relaxed">{parrafo}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
