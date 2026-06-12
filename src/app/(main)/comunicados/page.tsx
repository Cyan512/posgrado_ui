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
        <div className="mx-auto max-w-4xl px-4">
          <BreadcrumbNav items={[
            { label: 'Inicio', href: '/' },
            { label: 'Comunicados' },
          ]} />
          <h1 className="mt-4 text-4xl font-bold tracking-tight">Comunicados</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {comunicados.length} comunicado{comunicados.length !== 1 ? 's' : ''} publicado{comunicados.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-12">
        <ComunicadosList comunicados={comunicados} />
      </section>
    </div>
  );
}
