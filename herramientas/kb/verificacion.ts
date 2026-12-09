import fs from 'node:fs';
import path from 'node:path';
import { leer, escribir, hoy } from './cargar.ts';
import type { Kb, Registro } from './tipos.ts';

export interface ItemPaquete {
  clave: string; afirmacion: string; estatus_asignado: string;
  fuentes: { ref: string; loc: string; cita?: string; url?: string }[];
}

export function paquete(kb: Kb, id: string, salida?: string): string {
  const c = kb.contenido.get(id);
  if (!c) throw new Error(`${id} no tiene contenido`);
  const fuentes = new Map(kb.fuentes.map((s) => [s.id, s]));
  const items: ItemPaquete[] = c.afirmaciones.map((a) => ({
    clave: `${id}#${a.id}`, afirmacion: a.texto, estatus_asignado: a.estatus,
    fuentes: a.fuentes.map((f) => ({ ...f, cita: fuentes.get(f.ref)?.cita, url: fuentes.get(f.ref)?.url })),
  }));
  const out = salida || path.join(kb.raiz, 'verificacion', `${id.replace(':', '-')}.paquete.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  escribir(out, items);
  console.log(`Paquete con ${items.length} afirmaciones: ${path.relative(kb.raiz, out)}`);
  console.log('Siguiente paso: lanzar el verificador con herramientas/plantillas/verificador.md');
  return out;
}

export interface ResultadoAfirmacion { clave: string; veredicto: string; cita?: string; problema?: string; estatus?: string }

export function aplicarAfirmaciones(kb: Kb, res: ResultadoAfirmacion[]): number {
  const porNodo = new Map<string, (ResultadoAfirmacion & { aid: string })[]>();
  for (const r of res) {
    const [id, aid] = r.clave.split('#');
    if (!porNodo.has(id)) porNodo.set(id, []);
    porNodo.get(id)!.push({ ...r, aid });
  }
  let n = 0;
  for (const [id, lista] of porNodo) {
    const c = kb.contenido.get(id);
    if (!c) { console.warn(`aviso: ${id} sin contenido, se omite`); continue; }
    const { _archivo, ...doc } = c;
    for (const r of lista) {
      const a = doc.afirmaciones.find((x) => x.id === r.aid);
      if (!a) { console.warn(`aviso: ${r.clave} no existe`); continue; }
      a.verificacion = { veredicto: r.veredicto as any, fecha: hoy(), metodo: 'subagente independiente (solo afirmación y pasaje fuente)', cita: r.cita || null, problema: r.problema || null };
      if (r.estatus && r.estatus !== 'ok') a.verificacion.estatus_sugerido = r.estatus;
      n++;
    }
    doc.actualizado = hoy();
    doc.historial.push({ fecha: hoy(), cambio: `Verificación independiente aplicada a ${lista.length} afirmaciones.` });
    escribir(path.join(kb.raiz, 'kb', _archivo), doc);
  }
  console.log(`Veredictos aplicados: ${n}. Revisa las "parcial" y "no_respaldada" antes de compilar.`);
  return n;
}

export function nuevoId(raiz: string, cant = 1): string[] {
  const p = path.join(raiz, 'kb', 'registro.json');
  const r = leer<Registro>(p);
  const ids: string[] = [];
  for (let i = 0; i < cant; i++) ids.push(`ATL:${String(r.siguiente + i).padStart(5, '0')}`);
  r.siguiente += cant;
  escribir(p, r);
  return ids;
}
