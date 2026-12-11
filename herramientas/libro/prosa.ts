// Verificación de la prosa: cada bloque de una sección publicada frente a las afirmaciones que cita.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { escribir, hoy } from '../kb/cargar.ts';
import { dirLibro } from './cargar.ts';
import type { Kb } from '../kb/tipos.ts';
import type { Bloque, Libro, SeccionFuente, VerificacionProsa, VeredictoProsa } from './tipos.ts';

export const normalizar = (s: string) => s.replace(/\s+/g, ' ').trim();
export const hashTexto = (s: string) => crypto.createHash('sha256').update(normalizar(s)).digest('hex').slice(0, 16);

export interface ItemProsa {
  clave: string; tipo: Bloque['tipo']; texto: string; hash: string;
  afirmaciones: { clave: string; texto: string }[];
}
export interface ResultadoProsa { clave: string; veredicto: VeredictoProsa; problema: string | null }

const DIDACTICOS = new Set(['analogia', 'para-pensar', 'interpretacion']);

/** Afirmaciones que respaldan un bloque: las de sus notas; en un bloque didáctico, las de toda la sección. */
function citasDe(sec: SeccionFuente, b: Bloque): string[] {
  const notas = DIDACTICOS.has(b.tipo) ? sec.bloques.flatMap((x) => x.notas.flat()) : b.notas.flat();
  return [...new Set(notas)];
}
function textoAfirmacion(kb: Kb, nota: string): string {
  const [id, aid] = nota.split('#');
  return kb.contenido.get(id)?.afirmaciones.find((a) => a.id === aid)?.texto ?? '(afirmación inexistente)';
}

/** Huella de lo verificado: el texto del bloque y el de las afirmaciones que cita. Cambiar cualquiera la cambia. */
export function huellaBloque(kb: Kb, sec: SeccionFuente, b: Bloque): string {
  const citas = citasDe(sec, b).map((c) => `${c} ${normalizar(textoAfirmacion(kb, c))}`);
  return hashTexto([b.md, ...citas].join('\n'));
}

/** ¿Tiene este bloque un veredicto «fiel» vigente (misma huella)? */
export function estadoBloque(kb: Kb, libro: Libro, capitulo: string, sec: SeccionFuente, b: Bloque): 'fiel' | 'falta' | 'no-fiel' | 'cambiado' {
  if (b.tipo === 'figura') return 'fiel';
  const v = libro.verificaciones.get(capitulo)?.bloques[b.clave];
  if (!v) return 'falta';
  if (v.hash !== huellaBloque(kb, sec, b)) return 'cambiado';
  return v.veredicto === 'fiel' ? 'fiel' : 'no-fiel';
}

export function paqueteProsa(kb: Kb, libro: Libro, clave: string): ItemProsa[] {
  const cap = libro.capitulos.get(clave);
  if (!cap) throw new Error(`No hay kb/libro/capitulos/${clave}.md`);
  const items: ItemProsa[] = [];
  for (const sec of cap.secciones) {
    if (sec.estado !== 'publicada') continue;
    for (const b of sec.bloques) {
      if (estadoBloque(kb, libro, clave, sec, b) === 'fiel') continue;
      const afirmaciones = citasDe(sec, b).map((c) => ({ clave: c, texto: textoAfirmacion(kb, c) }));
      items.push({ clave: b.clave, tipo: b.tipo, texto: b.md, hash: huellaBloque(kb, sec, b), afirmaciones });
    }
  }
  return items;
}

/**
 * Aplica los veredictos del verificador. Cada resultado se contrasta con el paquete que vio el verificador:
 * si el bloque no estaba en él, o si su texto o sus afirmaciones cambiaron desde entonces, el veredicto se rechaza.
 */
export function aplicarProsa(kb: Kb, libro: Libro, resultados: ResultadoProsa[], paquete: ItemProsa[]): number {
  const bloques = new Map<string, { sec: SeccionFuente; b: Bloque }>();
  for (const cap of libro.capitulos.values()) for (const sec of cap.secciones) for (const b of sec.bloques) bloques.set(b.clave, { sec, b });
  const vistos = new Map(paquete.map((i) => [i.clave, i]));
  const tocados = new Set<string>();
  let n = 0;
  for (const r of resultados) {
    const x = bloques.get(r.clave);
    if (!x) { console.warn(`aviso: el bloque ${r.clave} no existe; no se aplica`); continue; }
    const item = vistos.get(r.clave);
    if (!item) { console.warn(`aviso: el bloque ${r.clave} no estaba en el paquete; no se aplica`); continue; }
    if (item.hash !== huellaBloque(kb, x.sec, x.b)) {
      console.warn(`aviso: el bloque ${r.clave} o sus afirmaciones cambiaron desde el paquete; no se aplica (genera otro paquete)`);
      continue;
    }
    const capitulo = r.clave.split('#')[0];
    const v: VerificacionProsa = libro.verificaciones.get(capitulo) ?? { capitulo, bloques: {} };
    v.bloques[r.clave] = { veredicto: r.veredicto, hash: item.hash, fecha: hoy(), problema: r.problema ?? null };
    libro.verificaciones.set(capitulo, v);
    tocados.add(capitulo);
    n++;
  }
  const dir = path.join(dirLibro(libro.raiz), 'verificacion');
  fs.mkdirSync(dir, { recursive: true });
  for (const c of tocados) escribir(path.join(dir, `${c}.json`), libro.verificaciones.get(c));
  console.log(`Veredictos de prosa aplicados: ${n}. Reescribe los "parcial" e "infiel" y vuelve a verificarlos.`);
  return n;
}
