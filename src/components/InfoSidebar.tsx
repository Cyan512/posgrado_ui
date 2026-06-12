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
    <aside className="w-80 shrink-0 hidden lg:block">
      <div className="rounded-2xl border bg-card shadow-sm sticky top-24">
        <div className="p-5 border-b border-border/50">
          <h3 className="font-heading text-xs font-bold tracking-widest uppercase text-accent">
            Información del programa
          </h3>
        </div>

        <div className="divide-y divide-border/50">
          <div className="flex items-center gap-3 p-5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/5">
              <GraduationCap className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Tipo</p>
              <p className="text-sm font-semibold truncate">{tipoNombre}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/5">
              <Building2 className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Facultad</p>
              <p className="text-sm font-semibold truncate">{facultad?.nombre ?? 'Sin facultad'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/5">
              <Clock className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Modalidad</p>
              <p className="text-sm font-semibold truncate">{modalidad}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/5">
              <BookOpen className="size-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Estado</p>
              {convocatoria ? (
                <span className="inline-block text-[11px] font-bold tracking-widest uppercase text-accent">
                  Convocatoria abierta
                </span>
              ) : (
                <span className="text-sm font-semibold text-muted-foreground">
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
