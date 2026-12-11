// Tipos del libro (kb/libro/).

export interface CapituloIndice {
  clave: string; numero: number; titulo: string;
  cubre: string[]; antes: string[]; llevaA: string[];
}
export interface Parte { clave: string; numero: string; titulo: string; capitulos: CapituloIndice[] }
export interface IndiceLibro { naturaleza: string; partes: Parte[] }

export type TipoBloque = 'parrafo' | 'transicion' | 'analogia' | 'para-pensar' | 'interpretacion' | 'figura';
export interface Bloque { clave: string; tipo: TipoBloque; md: string; notas: string[][] }
/** atl: el tema del pozo que desarrolla la sección ({#id .atl-00251}), o null si no corresponde a uno. */
export interface SeccionFuente { id: string; titulo: string; estado: 'publicada' | 'en-preparacion'; atl: string | null; bloques: Bloque[] }
/** preambulo: texto escrito antes del primer ## (no se publica; el validador lo señala). */
export interface CapituloFuente { clave: string; titulo: string; entradilla: string; preambulo: string; secciones: SeccionFuente[] }

export type VeredictoProsa = 'fiel' | 'parcial' | 'infiel';
export interface VerificacionProsa {
  capitulo: string;
  bloques: Record<string, { veredicto: VeredictoProsa; hash: string; fecha: string; problema: string | null }>;
}

export interface Libro {
  raiz: string;
  indice: IndiceLibro;
  capitulos: Map<string, CapituloFuente>;
  verificaciones: Map<string, VerificacionProsa>;
}
