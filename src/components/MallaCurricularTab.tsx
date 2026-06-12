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

const romanMap: Record<string, number> = {
  I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6,
  VII: 7, VIII: 8, IX: 9, X: 10,
};

function parseSemestre(sem: string): number {
  const trimmed = sem.trim();
  if (romanMap[trimmed]) return romanMap[trimmed];
  const num = parseInt(trimmed, 10);
  if (!isNaN(num)) return num;
  return Infinity;
}

export function MallaCurricularTab({ cursos }: Props) {
  const grouped = cursos.reduce<Record<string, typeof cursos>>((acc, c) => {
    const sem = c.programaCurso.semestre;
    (acc[sem] ??= []).push(c);
    return acc;
  }, {});
  const semestres = Object.keys(grouped).sort((a, b) => parseSemestre(a) - parseSemestre(b));

  if (semestres.length === 0) {
    return <p className="text-muted-foreground">Información de malla curricular no disponible.</p>;
  }

  return (
    <>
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
    </>
  );
}
