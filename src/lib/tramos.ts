// Orden de lectura: tramos (secciones, o el capítulo entero si no tiene) y sus vecinos.
import type { CapituloD } from './datos.ts';

/** Tramo de lectura: una sección de un capítulo, o el capítulo entero si no tiene secciones. */
export interface Tramo { capitulo: string; seccion: string | null; titulo: string; publicada: boolean }

export const tramosDe = (capitulos: CapituloD[]): Tramo[] => capitulos.flatMap((c): Tramo[] =>
  c.secciones.length
    ? c.secciones.map((s, i) => ({ capitulo: c.clave, seccion: s.id, titulo: `${c.numero}.${i + 1} ${s.titulo}`, publicada: s.estado === 'publicada' }))
    : [{ capitulo: c.clave, seccion: null, titulo: `${c.numero} ${c.titulo}`, publicada: false }]);

/**
 * Anterior y siguiente en el orden del libro. Si el siguiente está en preparación, siguientePublicado
 * señala el próximo tramo con prosa, para no tener que recorrer los esbozos vacíos uno a uno.
 */
export function vecinosEn(tramos: Tramo[], cap: string, seccion: string | null) {
  const i = tramos.findIndex((t) => t.capitulo === cap && t.seccion === seccion);
  const anterior = i > 0 ? tramos[i - 1] : null;
  const siguiente = i >= 0 && i < tramos.length - 1 ? tramos[i + 1] : null;
  const siguientePublicado = siguiente && !siguiente.publicada ? tramos.slice(i + 2).find((t) => t.publicada) ?? null : null;
  return { anterior, siguiente, siguientePublicado };
}

/** Frase de la portada sobre los capítulos en preparación, con y sin esquema. */
export function frasePendientes(capitulos: CapituloD[]): string {
  const pend = capitulos.filter((c) => c.estado !== 'publicado');
  if (!pend.length) return '';
  const con = pend.filter((c) => c.secciones.length && !c.esquemaPendiente).length;
  const sin = pend.length - con;
  if (!sin) return `Los ${pend.length} en preparación muestran su esquema mientras se investigan.`;
  if (!con) return `Los ${pend.length} en preparación esperan que se investigue su esquema.`;
  const muestra = con === 1 ? '1 muestra su esquema' : `${con} muestran su esquema`;
  const espera = sin === 1 ? '1 espera que se investigue' : `${sin} esperan que se investigue`;
  return `De los ${pend.length} en preparación, ${muestra} y ${espera}.`;
}
