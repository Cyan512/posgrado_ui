import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { comunicadoService } from '@/src/services';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';

export async function generateStaticParams() {
  const comunicados = await comunicadoService.getAll();
  return comunicados.map(c => ({ slug: c.slug }));
}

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
      <section className="relative overflow-hidden bg-gradient-to-br from-black/90 via-black/80 to-primary/40">
        {comunicado.imagen && (
          <Image
            src={comunicado.imagen}
            alt={comunicado.titulo}
            fill
            className="object-cover opacity-20 scale-105"
            sizes="100vw"
            priority
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-20">
          <BreadcrumbNav light items={[
            { label: 'Inicio', href: '/' },
            { label: 'Comunicados', href: '/comunicados' },
            { label: comunicado.titulo },
          ]} />
          <h1 className="font-heading mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {comunicado.titulo}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent" />
              {comunicado.fecha_publicacion}
            </span>
            <span className="text-white/20">/</span>
            <span className="text-xs font-bold tracking-widest uppercase text-accent">
              {comunicado.tipo}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
        {comunicado.imagen && (
          <div className="relative mb-8 h-64 w-full overflow-hidden rounded-xl">
            <Image
              src={comunicado.imagen}
              alt={comunicado.titulo}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
              unoptimized
            />
          </div>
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
