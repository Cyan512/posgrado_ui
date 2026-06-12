'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/src/components/ui/tabs';
import { ProgramaHero } from '@/src/components/ProgramaHero';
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
      <ProgramaHero
        programa={programa}
        tipoSlug={tipoSlug}
        tipoNombre={tipoNombre}
        facultad={facultad}
      />


      <Tabs defaultValue="presentacion">
        <div className="w-full">
          <div className="max-w-7xl mx-auto px-6">
            <TabsList className="flex space-x-1 md:space-x-4 lg:space-x-8 overflow-x-auto scrollbar-none p-0 bg-transparent h-auto border-0  rounded-none border-b">
              <TabsTrigger
                value="presentacion"
                className="h-auto px-4  text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden group-data-[variant=default]/tabs-list:data-active:shadow-none"
              >
                Presentación
              </TabsTrigger>
              <TabsTrigger
                value="malla"
                className="h-auto px-4  text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden group-data-[variant=default]/tabs-list:data-active:shadow-none"
              >
                Malla Curricular
              </TabsTrigger>
              <TabsTrigger
                value="inversion"
                className="h-auto px-4 text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden group-data-[variant=default]/tabs-list:data-active:shadow-none"
              >
                Inversión y Becas
              </TabsTrigger>
              <TabsTrigger
                value="lineas"
                className="h-auto px-4  text-sm md:text-base font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary bg-transparent transition-colors whitespace-nowrap rounded-none shadow-none after:hidden group-data-[variant=default]/tabs-list:data-active:shadow-none"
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
