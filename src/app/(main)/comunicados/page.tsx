import type { Metadata } from 'next';
import { comunicadoService } from '@/src/services';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';
import { ComunicadosList } from '@/src/components/ComunicadosList';

export const metadata: Metadata = {
  title: 'Comunicados | Posgrado',
  description: 'Comunicados oficiales de la Escuela de Posgrado.',
};

export default async function ComunicadosPage() {
  const comunicados = await comunicadoService.getAll();

  return (
    <div className="flex flex-col flex-1">
      <section className="w-full bg-muted py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <BreadcrumbNav items={[
            { label: 'Inicio', href: '/' },
            { label: 'Comunicados' },
          ]} />
          <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight">Comunicados</h1>
          <p className="mt-2 text-lg text-muted-foreground">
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
