import { notFound } from 'next/navigation';
import Link from 'next/link';
import { programaService, facultadService, tipoProgramaService } from '@/src/services';

export default async function ProgramaPage({
  params,
}: {
  params: Promise<{ tipoSlug: string; slug: string }>;
}) {
  const { tipoSlug, slug } = await params;

  const [programa, tipo] = await Promise.all([
    programaService.getBySlug(slug),
    tipoProgramaService.getBySlug(tipoSlug),
  ]);

  if (!programa || !tipo) notFound();

  const facultad = await facultadService.getById(programa.facultad_id);
  const cursos = await programaService.getCursosBySlug(slug);

  const order = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const grouped = cursos.reduce<Record<string, typeof cursos>>((acc, c) => {
    const sem = c.programaCurso.semestre;
    (acc[sem] ??= []).push(c);
    return acc;
  }, {});
  const semestres = Object.keys(grouped).sort((a, b) => order.indexOf(a) - order.indexOf(b));

  return (
    <div className="flex flex-col flex-1">
      <section className="relative bg-muted">
        {programa.imagen && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${programa.imagen})` }}
          />
        )}
        <div className="relative mx-auto max-w-4xl px-4 py-16">
          <Link
            href={`/${tipoSlug}`}
            className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            &larr; Volver a {tipo.nombre}
          </Link>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {programa.nombre}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span>{tipo.nombre}</span>
            <span className="text-border">|</span>
            <span>{facultad?.nombre ?? 'Sin facultad'}</span>
            {programa.convocatoria && (
              <>
                <span className="text-border">|</span>
                <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
                  Convocatoria abierta
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl flex-1 space-y-10 px-4 py-12">
        {programa.objetivo_general && (
          <div>
            <h2 className="mb-3 text-xl font-semibold">Objetivo general</h2>
            <p className="leading-relaxed text-muted-foreground">
              {programa.objetivo_general}
            </p>
          </div>
        )}

        {programa.objetivos_especificos && (
          <div>
            <h2 className="mb-3 text-xl font-semibold">Objetivos específicos</h2>
            <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
              {programa.objetivos_especificos.split('\n').map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {programa.perfil_egresado && (
          <div>
            <h2 className="mb-3 text-xl font-semibold">Perfil del egresado</h2>
            <p className="leading-relaxed text-muted-foreground">
              {programa.perfil_egresado}
            </p>
          </div>
        )}

        <div>
          <h2 className="mb-6 text-xl font-semibold">Plan de estudios</h2>

          {semestres.map(sem => (
            <div key={sem} className="mb-8">
              <h3 className="mb-3 text-base font-semibold">{sem} Semestre</h3>
              <div className="overflow-hidden rounded-xl border">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium">Curso</th>
                      <th className="px-4 py-3 text-center font-medium">Créditos</th>
                      <th className="px-4 py-3 text-center font-medium">Categoría</th>
                      <th className="px-4 py-3 text-right font-medium">Costo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grouped[sem].map((curso, i) => (
                      <tr key={curso.id} className={i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}>
                        <td className="px-4 py-3">{curso.nombre}</td>
                        <td className="px-4 py-3 text-center">{curso.creditos}</td>
                        <td className="px-4 py-3 text-center">{curso.categoria}</td>
                        <td className="px-4 py-3 text-right">
                          S/ {curso.programaCurso.costo_cuota}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
