'use client';

import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/src/components/ui/tabs';
import { BreadcrumbNav } from '@/src/components/BreadcrumbNav';
import { PresentacionTab } from '@/src/components/PresentacionTab';
import { MallaCurricularTab } from '@/src/components/MallaCurricularTab';
import { InversionBecasTab } from '@/src/components/InversionBecasTab';
import { LineasInvestigacionTab } from '@/src/components/LineasInvestigacionTab';
import { InfoSidebar } from '@/src/components/InfoSidebar';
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

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-black/90 via-black/80 to-primary/50">
        {programa.imagen && (
          <Image
            src={programa.imagen}
            alt={programa.nombre}
            fill
            className="object-cover opacity-20 scale-105"
            sizes="100vw"
            priority
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-20">
          <BreadcrumbNav light items={[
            { label: 'Inicio', href: '/' },
            { label: tipoNombre, href: `/${tipoSlug}` },
            { label: programa.nombre },
          ]} />

          <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mt-6">
            {programa.nombre}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent" />
              {tipoNombre}
            </span>
            <span className="text-white/20">/</span>
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent" />
              {facultad?.nombre ?? 'Sin facultad'}
            </span>
            <span className="text-white/20">/</span>
            <span>{programa.modalidad}</span>
            {programa.convocatoria && (
              <>
                <span className="text-white/20">/</span>
                <span className="text-xs font-bold tracking-widest uppercase text-accent">
                  Convocatoria abierta
                </span>
              </>
            )}
          </div>
        </div>
      </section>


      <Tabs defaultValue="presentacion">
        <div className="w-full border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6">
            <TabsList className="flex space-x-1 md:space-x-4 lg:space-x-8 overflow-x-auto scrollbar-none p-0 bg-transparent h-auto border-0">
              <TabsTrigger
                value="presentacion"
                className="h-auto px-4  text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden"
              >
                Presentación
              </TabsTrigger>
              <TabsTrigger
                value="malla"
                className="h-auto px-4  text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden"
              >
                Malla Curricular
              </TabsTrigger>
              <TabsTrigger
                value="inversion"
                className="h-auto px-4 text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden"
              >
                Inversión y Becas
              </TabsTrigger>
              <TabsTrigger
                value="lineas"
                className="h-auto px-4  text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden"
              >
                Líneas de Investigación
              </TabsTrigger>
            </TabsList>
          </div>
        </div>
        <main className="grow max-w-7xl mx-auto w-full px-6 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-2">
              <TabsContent value="presentacion" className="mt-0">
                <PresentacionTab programa={programa} />
              </TabsContent>

              <TabsContent value="malla" className="mt-0">
                <MallaCurricularTab cursos={cursos} />
              </TabsContent>

              <TabsContent value="inversion" className="mt-0">
                <InversionBecasTab cursos={cursos} modalidad={programa.modalidad} />
              </TabsContent>

              <TabsContent value="lineas" className="mt-0">
                <LineasInvestigacionTab programa={programa} />
              </TabsContent>
            </div>
            <aside className="lg:col-span-1">
              <InfoSidebar
                tipoNombre={tipoNombre}
                facultad={facultad}
                modalidad={programa.modalidad}
                convocatoria={programa.convocatoria}
              />
            </aside>
          </div>
        </main>
      </Tabs>
    </>
  );
}
