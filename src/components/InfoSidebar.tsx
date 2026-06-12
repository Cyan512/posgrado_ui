import { GraduationCap, Building2, Clock, BookOpen } from 'lucide-react';
import type { Facultad } from '@/src/models';

interface Props {
  tipoNombre: string;
  facultad: Facultad | undefined;
  modalidad: string;
  convocatoria: boolean;
}

export function InfoSidebar({ tipoNombre, facultad, modalidad, convocatoria }: Props) {
  return (
    <aside className="w-full">
      <div className="border bg-card shadow-sm overflow-hidden sticky top-24">
        {/* Header */}
        <div className="px-6 py-4 border-b bg-muted/30">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Información del Programa
          </h3>
        </div>

        {/* Content */}
        <div className="divide-y divide-border/50">
          {/* Tipo */}
          <div className="px-6 py-4 hover:bg-muted/20 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10  bg-primary/10 shrink-0">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Tipo de Programa
                </p>
                <p className="text-base font-semibold text-foreground">
                  {tipoNombre}
                </p>
              </div>
            </div>
          </div>

          {/* Facultad */}
          <div className="px-6 py-4 hover:bg-muted/20 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10  bg-primary/10 shrink-0">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Facultad
                </p>
                <p className="text-base font-semibold text-foreground">
                  {facultad?.nombre ?? 'Sin facultad'}
                </p>
              </div>
            </div>
          </div>

          {/* Modalidad */}
          <div className="px-6 py-4 hover:bg-muted/20 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10  bg-primary/10 shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Modalidad
                </p>
                <p className="text-base font-semibold text-foreground">
                  {modalidad}
                </p>
              </div>
            </div>
          </div>

          {/* Estado / Convocatoria */}
          <div className="px-6 py-4 hover:bg-muted/20 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 shrink-0">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                  Estado
                </p>
                {convocatoria ? (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-1  text-xs font-semibold bg-accent/20 ">
                      Convocatoria Abierta
                    </span>
                  </div>
                ) : (
                  <p className="text-base font-semibold text-muted-foreground">
                    Por Confirmar
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
