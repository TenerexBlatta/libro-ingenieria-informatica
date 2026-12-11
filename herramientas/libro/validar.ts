import fs from 'node:fs';
import path from 'node:path';
import type { Kb, Informe } from '../kb/tipos.ts';
import type { Libro } from './tipos.ts';
import { estadoBloque } from './prosa.ts';
import { dirLibro } from './cargar.ts';

export function validarLibro(kb: Kb, libro: Libro): Informe {
  const errores: string[] = [], avisos: string[] = [];
  const E = (m: string) => { errores.push(m); };
  const nodos = new Set(kb.nodos.map((n) => n.id));
  const padre = new Map(kb.nodos.map((n) => [n.id, n.padre ?? null]));
  const bajo = (id: string, raices: string[]) => {
    for (let x: string | null = id; x; x = padre.get(x) ?? null) if (raices.includes(x)) return true;
    return false;
  };
  const { indice } = libro;
  if (!indice.naturaleza) E('libro/indice.json: declara su naturaleza (p. ej. "Propuesta editorial")');

  const claves = new Set<string>();
  const caps = indice.partes.flatMap((p) => p.capitulos);
  for (const c of caps) {
    if (claves.has(c.clave)) E(`libro/indice.json: clave de capítulo repetida "${c.clave}"`);
    claves.add(c.clave);
  }
  for (const c of caps) {
    for (const campo of ['antes', 'llevaA'] as const)
      for (const k of c[campo] || []) if (!claves.has(k)) E(`libro/indice.json ${c.clave}: ${campo} apunta a capítulo inexistente "${k}"`);
    for (const id of c.cubre || []) if (!nodos.has(id)) E(`libro/indice.json ${c.clave}: cubre ${id}, que no existe en estructura/`);
  }

  for (const [clave, cap] of libro.capitulos) {
    const donde = `libro/capitulos/${clave}.md`;
    if (!claves.has(clave)) E(`${donde}: el capítulo "${clave}" no está en indice.json`);
    if (cap.clave !== clave) E(`${donde}: el frontmatter dice clave "${cap.clave}"`);
    if (!cap.titulo) E(`${donde}: falta titulo en el frontmatter`);
    if (!cap.entradilla) E(`${donde}: falta entradilla en el frontmatter`);
    if (cap.preambulo) E(`${donde}: hay texto antes de la primera sección; no se publicaría (muévelo a una sección)`);
    const ids = new Set<string>();
    const cubre = caps.find((c) => c.clave === clave)?.cubre ?? [];
    for (const sec of cap.secciones) {
      if (ids.has(sec.id)) E(`${donde}: sección repetida {#${sec.id}}`);
      if (sec.atl && !nodos.has(sec.atl)) E(`${donde} #${sec.id}: dice ${sec.atl}, que no existe en estructura/`);
      else if (sec.atl && !bajo(sec.atl, cubre)) E(`${donde} #${sec.id}: ${sec.atl} no está bajo los nodos que cubre el capítulo`);
      if (sec.estado === 'publicada' && !sec.bloques.length) E(`${donde} #${sec.id}: sección publicada sin prosa (quita .publicada o escríbela)`);
      ids.add(sec.id);
      sec.bloques.forEach((b, i) => {
        const d2 = `${donde} #${sec.id} bloque ${i + 1}`;
        for (const nota of b.notas.flat()) {
          const [id, aid] = nota.split('#');
          const a = kb.contenido.get(id)?.afirmaciones.find((x) => x.id === aid);
          if (!a) E(`${d2}: nota a afirmación inexistente ${nota}`);
          else if (a.verificacion?.veredicto !== 'respaldada') E(`${d2}: la nota ${nota} apunta a una afirmación que no está respaldada (${a.verificacion?.veredicto})`);
        }
        if (/—/.test(b.md)) avisos.push(`${d2}: usa raya larga (estilo: evitarla)`);
        if (/!\[[^\]]*\]\(/.test(b.md)) E(`${d2}: lleva una imagen; el libro no admite imágenes en la prosa (el HTML único no hace peticiones de red)`);
        if (b.tipo === 'analogia' && !/D[oó]nde falla/i.test(b.md)) E(`${d2}: la analogía debe decir «Dónde falla»`);
        if (b.tipo === 'figura') {
          const campos: Record<string, string> = {};
          for (const l of b.md.split(/\r?\n/)) {
            const idx = l.indexOf(':');
            if (idx > 0) campos[l.slice(0, idx).trim()] = l.slice(idx + 1).trim();
          }
          if (!campos.imagen) E(`${d2}: la figura debe indicar "imagen:" (ruta relativa dentro de kb/libro/)`);
          else if (!fs.existsSync(path.join(dirLibro(libro.raiz), campos.imagen))) E(`${d2}: no existe el archivo de figura "${campos.imagen}" en kb/libro/`);
          if (!campos.alt) E(`${d2}: la figura debe incluir texto alternativo "alt:"`);
          if (campos.modelo && !fs.existsSync(path.join(dirLibro(libro.raiz), campos.modelo))) E(`${d2}: no existe el modelo 3D "${campos.modelo}" en kb/libro/`);
        }
        if (sec.estado === 'publicada') {
          const e = estadoBloque(kb, libro, clave, sec, b);
          if (e === 'falta' || e === 'no-fiel') E(`${d2}: sin veredicto «fiel» en la verificación de prosa (paquete-prosa ${clave})`);
          if (e === 'cambiado') E(`${d2}: el texto o sus afirmaciones citadas cambiaron desde su verificación de prosa; vuelve a verificarlo (paquete-prosa ${clave})`);
        }
        if (sec.estado === 'publicada' && b.tipo === 'parrafo' && b.notas.length === 0) E(`${d2}: párrafo sin nota en una sección publicada (añade su nota o márcalo como transición)`);
      });
    }
  }
  return { errores, avisos };
}
