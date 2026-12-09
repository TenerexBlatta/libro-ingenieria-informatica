// Tipos del pozo de conocimiento (kb/).

export const ESTADOS = ['esqueleto', 'fuente-unica', 'verificado', 'disputado'] as const;
export const ESTATUS = ['Demostrado', 'Evidencia empírica', 'Convención o estándar', 'Consenso de manuales', 'Disputado o abierto'] as const;
export const TIPOS = ['campo', 'area', 'tema', 'subtema', 'concepto'] as const;
export const NIVELES = ['A', 'B', 'C', 'D'] as const;
export const VEREDICTOS = ['respaldada', 'parcial', 'no_respaldada', 'pendiente'] as const;

export type Estado = (typeof ESTADOS)[number];
export type Veredicto = (typeof VEREDICTOS)[number];

export interface Registro { siguiente: number; retirados?: string[]; [k: string]: unknown }

export interface Fuente {
  id: string; nivel: string; cita: string; titulo: string; etiqueta: string;
  anio: number | string; consultada: string; url?: string; doi?: string; isbn?: string;
  [k: string]: unknown;
}

export interface RefFuente { ref: string; loc: string; [k: string]: unknown }

export interface Relacion { tipo: string; con: string; fuente: RefFuente; nota?: string }

export interface Nodo {
  id: string; tipo: string; padre: string | null; orden?: number;
  titulo: { en: string; es?: string };
  mapeos?: { swebok_v4a?: string; acm_ccs2012?: string | null; [k: string]: unknown };
  relaciones?: Relacion[];
  [k: string]: unknown;
}

export interface Verificacion {
  veredicto: Veredicto; fecha?: string; metodo?: string; cita?: string | null;
  problema?: string | null; estatus_sugerido?: string;
}

export interface Afirmacion {
  id: string; texto: string; estatus: string; fuentes: RefFuente[];
  verificacion: Verificacion; [k: string]: unknown;
}

export interface Ficha {
  id: string; estado: Estado; resumen: string; afirmaciones: Afirmacion[];
  adaptacion?: { donde_falla?: string; [k: string]: unknown };
  siguiente_lectura?: RefFuente[];
  historial: { fecha: string; cambio: string }[];
  actualizado?: string;
  [k: string]: unknown;
}


export interface Kb {
  raiz: string;
  registro: Registro;
  fuentes: Fuente[];
  nodos: Nodo[];
  origen: Map<string, string>;
  contenido: Map<string, Ficha & { _archivo: string }>;
}

export interface Informe { errores: string[]; avisos: string[] }
