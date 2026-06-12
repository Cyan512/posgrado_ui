// ======================
// FACULTAD
// ======================
export interface Facultad {
    id: number;
    nombre: string;
}

// ======================
// TIPO PROGRAMA
// ======================
export interface TipoPrograma {
    id: number;
    nombre: string;
    imagen_card?: string | null;
    imagen_bg?: string | null;
    slug: string;
}

// ======================
// CURSO
// ======================
export interface Curso {
    id: number;
    nombre: string;
    creditos: number;
    categoria: string;
}

// ======================
// PROGRAMA
// ======================
export interface Programa {
    id: number;
    nombre: string;
    slug: string;
    imagen?: string | null;
    convocatoria: boolean;
    objetivo_general?: string | null;
    objetivos_especificos?: string | null;
    perfil_egresado?: string | null;
    facultad_id: number;
    tipo_programa_id: number;
    modalidad: string;
    lineas_investigacion?: string | null;
}

// ======================
// PROGRAMA_CURSO (tabla intermedia)
// ======================
export interface ProgramaCurso {
    id: number;
    semestre: string;
    costo_matricula: number;
    numero_matriculas: number;
    costo_cuota: number;
    numero_cuotas: number;
    programa_id: number;
    curso_id: number;
}

// ======================
// COMUNICADO
// ======================
export interface Comunicado {
    id: number;
    titulo: string;
    slug: string;
    resumen: string;
    contenido: string;
    imagen?: string | null;
    fecha_publicacion: string;
    tipo: string;
}