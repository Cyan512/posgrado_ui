'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/src/components/ui/tabs';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';
import type { Programa, Facultad } from '@/src/models';

interface CursoConRelacion {
  nombre: string;
  creditos: number;
  categoria: string;
  programaCurso: {
    semestre: string;
    costo_matricula: number;
    numero_matriculas: number;
    costo_cuota: number;
    numero_cuotas: number;
  };
}

interface Props {
  programa: Programa;
  tipoSlug: string;
  tipoNombre: string;
  facultad: Facultad | undefined;
  cursos: CursoConRelacion[];
}

export function ProgramaTabs({ programa, tipoSlug, tipoNombre, facultad, cursos }: Props) {
  const order = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  const grouped = cursos.reduce<Record<string, typeof cursos>>((acc, c) => {
    const sem = c.programaCurso.semestre;
    (acc[sem] ??= []).push(c);
    return acc;
  }, {});
  const semestres = Object.keys(grouped).sort((a, b) => order.indexOf(a) - order.indexOf(b));

  const primeraRelacion = cursos[0]?.programaCurso;
  const costoTotalMatricula = primeraRelacion
    ? primeraRelacion.costo_matricula * primeraRelacion.numero_matriculas
    : 0;
  const costoTotalCuotas = primeraRelacion
    ? primeraRelacion.costo_cuota * primeraRelacion.numero_cuotas
    : 0;

  return (
    <div className="flex flex-col flex-1">
      <section className="relative bg-muted">
        {programa.imagen && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${programa.imagen})` }}
          />
        )}
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-16">
          <BreadcrumbNav items={[
            { label: 'Inicio', href: '/' },
            { label: tipoNombre, href: `/${tipoSlug}` },
            { label: programa.nombre },
          ]} />

          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {programa.nombre}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span>{tipoNombre}</span>
            <span className="text-border">|</span>
            <span>{facultad?.nombre ?? 'Sin facultad'}</span>
            <span className="text-border">|</span>
            <span>{programa.modalidad}</span>
            {programa.convocatoria && (
              <>
                <span className="text-border">|</span>
                <span className="text-xs font-bold tracking-widest uppercase text-accent">
                  Convocatoria abierta
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 md:px-6 lg:px-8 py-16">
        <Tabs defaultValue="presentacion" className="w-full">
          <TabsList variant="line" className="w-full justify-start">
            <TabsTrigger value="presentacion">Presentación</TabsTrigger>
            <TabsTrigger value="malla">Malla Curricular</TabsTrigger>
            <TabsTrigger value="inversion">Inversión</TabsTrigger>
            <TabsTrigger value="lineas">Líneas de Investigación</TabsTrigger>
          </TabsList>

          <TabsContent value="presentacion" className="pt-8">
            <div className="space-y-10">
              {programa.objetivo_general && (
                <div>
                  <h2 className="font-heading mb-3 text-xl font-semibold">Objetivo general</h2>
                  <p className="leading-relaxed text-muted-foreground">
                    {programa.objetivo_general}
                  </p>
                </div>
              )}

              {programa.objetivos_especificos && (
                <div>
                  <h2 className="font-heading mb-3 text-xl font-semibold">Objetivos específicos</h2>
                  <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                    {programa.objetivos_especificos.split('\n').map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {programa.perfil_egresado && (
                <div>
                  <h2 className="font-heading mb-3 text-xl font-semibold">Perfil del graduado</h2>
                  <p className="leading-relaxed text-muted-foreground">
                    {programa.perfil_egresado}
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="malla" className="pt-8">
            {semestres.map(sem => (
              <div key={sem} className="mb-8">
                <h3 className="font-heading mb-3 text-base font-semibold">{sem} Semestre</h3>
                <div className="overflow-hidden rounded-xl border shadow-sm">
                  <table className="w-full text-sm [&_tr:nth-child(even)]:bg-muted/50">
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
                        <tr key={i}>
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
          </TabsContent>

          <TabsContent value="inversion" className="pt-8">
            {primeraRelacion ? (
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <p className="text-sm text-muted-foreground">Matrícula</p>
                  <p className="mt-1 text-2xl font-bold">
                    S/ {primeraRelacion.costo_matricula}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {primeraRelacion.numero_matriculas} vez por programa
                  </p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <p className="text-sm text-muted-foreground">Cuota mensual</p>
                  <p className="mt-1 text-2xl font-bold">
                    S/ {primeraRelacion.costo_cuota}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {primeraRelacion.numero_cuotas} cuotas por semestre
                  </p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <p className="text-sm text-muted-foreground">Total en matrículas</p>
                  <p className="mt-1 text-2xl font-bold">
                    S/ {costoTotalMatricula}
                  </p>
                </div>
                <div className="rounded-xl border bg-card p-6 shadow-sm">
                  <p className="text-sm text-muted-foreground">Total en cuotas</p>
                  <p className="mt-1 text-2xl font-bold">
                    S/ {costoTotalCuotas}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Por semestre
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">Información de inversión no disponible.</p>
            )}
          </TabsContent>

          <TabsContent value="lineas" className="pt-8">
            {programa.lineas_investigacion ? (
              <div>
                <h2 className="font-heading mb-3 text-xl font-semibold">Líneas de Investigación</h2>
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  {programa.lineas_investigacion.split('\n').map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-muted-foreground">Próximamente.</p>
            )}
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
