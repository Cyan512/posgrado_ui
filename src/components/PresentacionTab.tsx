import type { Programa } from '@/src/models';

interface Props {
  programa: Programa;
}

export function PresentacionTab({ programa }: Props) {
  return (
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
  );
}
