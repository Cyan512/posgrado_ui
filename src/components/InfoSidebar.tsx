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
    <aside className="w-80 shrink-0">
      <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm sticky top-24">
        <h3 className="font-heading text-sm font-bold tracking-widest uppercase text-accent">
          Información del programa
        </h3>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Tipo</p>
              <p className="text-sm font-medium">{tipoNombre}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Facultad</p>
              <p className="text-sm font-medium">{facultad?.nombre ?? 'Sin facultad'}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Modalidad</p>
              <p className="text-sm font-medium">{modalidad}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <BookOpen className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Estado</p>
              {convocatoria ? (
                <span className="text-xs font-bold tracking-widest uppercase text-accent">
                  Convocatoria abierta
                </span>
              ) : (
                <span className="text-sm font-medium text-muted-foreground">
                  Por confirmar
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
