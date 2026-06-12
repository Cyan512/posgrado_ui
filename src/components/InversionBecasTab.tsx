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
  cursos: CursoConRelacion[];
}

export function InversionBecasTab({ cursos }: Props) {
  const primeraRelacion = cursos[0]?.programaCurso;

  if (!primeraRelacion) {
    return <p className="text-muted-foreground">Información de inversión no disponible.</p>;
  }

  const costoTotalMatricula = primeraRelacion.costo_matricula * primeraRelacion.numero_matriculas;
  const costoTotalCuotas = primeraRelacion.costo_cuota * primeraRelacion.numero_cuotas;

  return (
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
  );
}
