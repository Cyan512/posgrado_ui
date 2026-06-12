import { notFound } from 'next/navigation';
import Link from 'next/link';
import { tipoProgramaService, programaService, facultadService } from '@/src/services';

export async function generateStaticParams() {
  const tipos = await tipoProgramaService.getAll();
  return tipos.map(t => ({ tipoSlug: t.slug }));
}

export default async function TipoPage({
  params,
}: {
  params: Promise<{ tipoSlug: string }>;
}) {
  const { tipoSlug } = await params;

  const [tipo, programas, facultades] = await Promise.all([
    tipoProgramaService.getBySlug(tipoSlug),
    programaService.getByTipoSlug(tipoSlug),
    facultadService.getAll(),
  ]);

  if (!tipo) notFound();

  const facultadMap = new Map(facultades.map(f => [f.id, f.nombre]));

  return (
    <div className="flex flex-col flex-1">
      <section className="w-full bg-muted py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-4xl font-bold tracking-tight">{tipo.nombre}</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {programas.length} programa{programas.length !== 1 ? 's' : ''} disponible{programas.length !== 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
        {programas.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No hay programas disponibles en esta categoría.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programas.map(programa => (
              <Link
                key={programa.id}
                href={`/${tipoSlug}/${programa.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border bg-card transition hover:shadow-lg"
              >
                <div className="flex aspect-[16/9] items-center justify-center bg-muted">
                  {programa.imagen ? (
                    <div
                      className="h-full w-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${programa.imagen})` }}
                    />
                  ) : (
                    <span className="text-4xl text-muted-foreground/40">
                      {tipo.nombre.charAt(0)}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h2 className="text-lg font-semibold leading-snug group-hover:text-primary">
                    {programa.nombre}
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    {facultadMap.get(programa.facultad_id) ?? 'Sin facultad'}
                  </p>

                  {programa.convocatoria && (
                    <span className="mt-auto w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      Convocatoria abierta
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
