// Forma de src/generado/libro.json: la escribe la CLI (herramientas/libro/generar.ts) y la lee la app.

export interface RefNota { fuente: string; etiqueta: string; loc: string }
export interface NotaD { n: number; refs: RefNota[]; estatus: string[] }

export interface SeccionD {
  id: string; titulo: string; estado: 'publicada' | 'en-preparacion';
  html: string | null; notas: NotaD[]; peticion: string | null;
}

export interface CapituloD {
  clave: string; numero: number; parte: string; titulo: string;
  entradilla: string | null; estado: 'publicado' | 'en-preparacion';
  antes: string[]; llevaA: string[]; secciones: SeccionD[];
  esquemaPendiente: boolean; peticion: string;
}

export interface ParteD { clave: string; numero: string; titulo: string; capitulos: string[] }

export interface FuenteD { id: string; etiqueta: string; cita: string; nivel: string; url?: string; doi?: string }

export interface NodoTemario { id: string; titulo: string; tituloEn: string; capitulo: string | null; hijos: NodoTemario[] }

export interface DatosLibro {
  generado: string; naturaleza: string;
  partes: ParteD[]; capitulos: CapituloD[]; fuentes: FuenteD[]; temario: NodoTemario[];
}
