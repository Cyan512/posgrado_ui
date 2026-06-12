import type { Programa } from '@/src/models';

interface Props {
  programa: Programa;
}

export function LineasInvestigacionTab({ programa }: Props) {
  if (!programa.lineas_investigacion) {
    return <p className="text-muted-foreground">Próximamente.</p>;
  }

  return (
    <div>
      <h2 className="font-heading mb-3 text-xl font-semibold">Líneas de Investigación</h2>
      <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
        {programa.lineas_investigacion.split('\n').map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
