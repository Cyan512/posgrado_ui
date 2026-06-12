import type { Metadata } from 'next';
import { comunicadoService } from '@/src/services';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';
import { ComunicadosList } from '@/src/components/ComunicadosList';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Comunicados | Posgrado',
  description: 'Comunicados oficiales de la Escuela de Posgrado.',
};

export default async function ComunicadosPage() {
  const comunicados = await comunicadoService.getAll();

  return (
    <div className="flex flex-col flex-1">
      <section className="relative overflow-hidden bg-gradient-to-br from-black/90 via-black/80 to-primary/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-20">
          <BreadcrumbNav light items={[
            { label: 'Inicio', href: '/' },
            { label: 'Comunicados' },
          ]} />
          <h1 className="font-heading mt-6 text-4xl font-bold tracking-tight text-white">Comunicados</h1>
          <p className="mt-3 text-lg text-white/70">
            {comunicados.length} comunicado{comunicados.length !== 1 ? 's' : ''} publicado{comunicados.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
        <ComunicadosList comunicados={comunicados} />
      </section>
    </div>
  );
}
