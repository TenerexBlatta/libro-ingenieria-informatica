// Rutas por hash: #/, #/como-usar, #/bibliografia[/SRC:x], #/temario, #/<capitulo>, #/<capitulo>/<seccion>.
// Los enlaces del atlas antiguo (#/mapa/ATL:xxxxx) llevan al capítulo que cubre ese nodo.
import type { DatosLibro, NodoTemario } from './datos.ts';

export type Ruta =
  | { vista: 'portada' } | { vista: 'como-usar' } | { vista: 'bibliografia'; fuente?: string } | { vista: 'temario' }
  | { vista: 'capitulo'; capitulo: string; seccion: string | null };

const FIJAS = ['como-usar', 'bibliografia', 'temario'] as const;
const PORTADA: Ruta = { vista: 'portada' };

function buscarNodo(lista: NodoTemario[], id: string): NodoTemario | null {
  for (const n of lista) {
    if (n.id === id) return n;
    const h = buscarNodo(n.hijos, id);
    if (h) return h;
  }
  return null;
}

export function leerHash(hash: string, datos: DatosLibro): Ruta {
  let partes: string[];
  try { partes = decodeURIComponent(hash.replace(/^#\/?/, '')).split('/').filter(Boolean); }
  catch { return PORTADA; }
  if (partes.length === 0) return PORTADA;
  const [a, b] = partes;
  if (a === 'mapa' && b) {
    const c = buscarNodo(datos.temario, b)?.capitulo;
    return c ? { vista: 'capitulo', capitulo: c, seccion: null } : PORTADA;
  }
  if (a === 'bibliografia' && b && datos.fuentes.some((f) => f.id === b)) return { vista: 'bibliografia', fuente: b };
  if ((FIJAS as readonly string[]).includes(a)) return { vista: a as (typeof FIJAS)[number] };
  const cap = datos.capitulos.find((c) => c.clave === a);
  if (!cap) return PORTADA;
  const seccion = b && cap.secciones.some((s) => s.id === b) ? b : null;
  return { vista: 'capitulo', capitulo: cap.clave, seccion };
}

export function escribirHash(r: Ruta): string {
  if (r.vista === 'portada') return '#/';
  if (r.vista === 'capitulo') return r.seccion ? `#/${r.capitulo}/${r.seccion}` : `#/${r.capitulo}`;
  if (r.vista === 'bibliografia' && r.fuente) return `#/bibliografia/${r.fuente}`;
  return `#/${r.vista}`;
}
