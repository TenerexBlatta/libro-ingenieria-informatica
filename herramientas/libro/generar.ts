// Convierte el pozo y el libro en src/generado/libro.json, lo que lee la app.
import fs from 'node:fs';
import path from 'node:path';
import { renderBloque } from './markdown.ts';
import { dirLibro } from './cargar.ts';
import type { Kb, Nodo } from '../kb/tipos.ts';
import type { Libro, SeccionFuente, Bloque } from './tipos.ts';
import type { DatosLibro, CapituloD, SeccionD, NotaD, RefNota, NodoTemario, FuenteD } from '../../src/lib/datos.ts';

const ROTULOS: Record<string, string> = { analogia: 'Una forma de verlo', 'para-pensar': 'Para pensar', interpretacion: 'Interpretación' };
const peticion = (que: string, titulo: string) => `Investiga ${que} «${titulo}» siguiendo PROTOCOLO.md`;
const tituloNodo = (n: Nodo) => n.titulo.es || n.titulo.en;
const porOrden = (a: Nodo, b: Nodo) => (a.orden ?? 0) - (b.orden ?? 0) || a.id.localeCompare(b.id);

function escaparHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderFigura(raiz: string, b: Bloque): string {
  const campos: Record<string, string> = {};
  for (const l of b.md.split(/\r?\n/)) {
    const idx = l.indexOf(':');
    if (idx > 0) campos[l.slice(0, idx).trim()] = l.slice(idx + 1).trim();
  }
  const baseLibro = dirLibro(raiz);
  const imgRel = campos.imagen || '';
  const imgAbs = path.join(baseLibro, imgRel);
  const alt = escaparHtml(campos.alt || '');
  const pie = campos.pie ? escaparHtml(campos.pie) : '';
  const modelo = campos.modelo ? escaparHtml(campos.modelo.replace(/^\/+/, '')) : '';

  let medioHtml = '';
  if (imgRel && fs.existsSync(imgAbs)) {
    const ext = path.extname(imgAbs).toLowerCase();
    if (ext === '.svg') {
      medioHtml = fs.readFileSync(imgAbs, 'utf8');
    } else {
      const mime = ext === '.webp' ? 'image/webp' : ext === '.png' ? 'image/png' : 'image/jpeg';
      const b64 = fs.readFileSync(imgAbs).toString('base64');
      medioHtml = `<img src="data:${mime};base64,${b64}" alt="${alt}" loading="lazy" decoding="async" />`;
    }
  }

  const btn3d = modelo
    ? `<button type="button" class="figura-btn-3d" data-modelo="${modelo}" data-alt="${alt}">Explorar en 3D</button>`
    : '';
  const pieHtml = pie || btn3d ? `<figcaption class="figura-pie"><span>${pie}</span>${btn3d}</figcaption>` : '';
  return `<figure class="figura-visual"${modelo ? ` data-modelo-src="${modelo}"` : ''}><div class="figura-escena" role="img" aria-label="${alt}">${medioHtml}</div>${pieHtml}</figure>`;
}

function envolver(b: Bloque, html: string): string {
  const r = ROTULOS[b.tipo];
  return r ? `<aside class="didactico ${b.tipo}"><p class="rotulo">${r}</p>${html}</aside>` : html;
}

function notasDe(kb: Kb, grupos: string[][], desde: number): NotaD[] {
  const fuentes = new Map(kb.fuentes.map((f) => [f.id, f]));
  return grupos.map((g, i) => {
    const refs: RefNota[] = []; const vistos = new Set<string>(); const estatus = new Set<string>();
    for (const nota of g) {
      const [id, aid] = nota.split('#');
      const a = kb.contenido.get(id)?.afirmaciones.find((x) => x.id === aid);
      if (!a) continue;
      estatus.add(a.estatus);
      for (const f of a.fuentes) {
        const k = `${f.ref}|${f.loc}`;
        if (vistos.has(k)) continue;
        vistos.add(k);
        refs.push({ fuente: f.ref, etiqueta: fuentes.get(f.ref)?.etiqueta ?? f.ref, loc: f.loc });
      }
    }
    return { n: desde + i, refs, estatus: [...estatus] };
  });
}

function seccionD(kb: Kb, capitulo: string, s: SeccionFuente): SeccionD {
  if (s.estado !== 'publicada')
    return { id: s.id, titulo: s.titulo, estado: 'en-preparacion', html: null, notas: [], peticion: peticion(s.atl ?? `${capitulo}#${s.id}`, s.titulo) };
  let n = 1; const partes: string[] = []; const notas: NotaD[] = [];
  for (const b of s.bloques) {
    if (b.tipo === 'figura') {
      partes.push(renderFigura(kb.raiz, b));
      continue;
    }
    const r = renderBloque(b, n);
    partes.push(envolver(b, r.html));
    notas.push(...notasDe(kb, b.notas, n));
    n += r.usadas;
  }
  return { id: s.id, titulo: s.titulo, estado: 'publicada', html: partes.join('\n'), notas, peticion: null };
}

export function generarDatos(kb: Kb, libro: Libro): DatosLibro {
  const porId = new Map(kb.nodos.map((n) => [n.id, n]));
  const hijos = new Map<string, Nodo[]>();
  for (const n of kb.nodos) if (n.padre) { if (!hijos.has(n.padre)) hijos.set(n.padre, []); hijos.get(n.padre)!.push(n); }
  for (const l of hijos.values()) l.sort(porOrden);

  const cubiertoPor = new Map<string, string>();
  for (const p of libro.indice.partes) for (const c of p.capitulos) for (const id of c.cubre) cubiertoPor.set(id, c.clave);
  const capituloDe = (id: string): string | null => {
    for (let n = porId.get(id); n; n = n.padre ? porId.get(n.padre) : undefined) if (cubiertoPor.has(n.id)) return cubiertoPor.get(n.id)!;
    return null;
  };

  const capitulos: CapituloD[] = [];
  for (const p of libro.indice.partes) for (const c of p.capitulos) {
    const fuente = libro.capitulos.get(c.clave);
    let secciones: SeccionD[];
    if (fuente) secciones = fuente.secciones.map((s) => seccionD(kb, c.clave, s));
    else secciones = c.cubre.flatMap((id) => (hijos.get(id) ?? []).filter((h) => h.tipo === 'tema')).map((t) => ({
      id: t.id.toLowerCase().replace(':', '-'), titulo: tituloNodo(t), estado: 'en-preparacion' as const,
      html: null, notas: [], peticion: peticion(t.id, tituloNodo(t)),
    }));
    capitulos.push({
      clave: c.clave, numero: c.numero, parte: p.clave, titulo: fuente?.titulo || c.titulo,
      entradilla: fuente?.entradilla || null,
      estado: secciones.some((s) => s.estado === 'publicada') ? 'publicado' : 'en-preparacion',
      antes: c.antes, llevaA: c.llevaA, secciones,
      esquemaPendiente: !fuente && secciones.length === 0,
      peticion: peticion(c.clave, c.titulo),
    });
  }

  const arbol = (n: Nodo): NodoTemario => ({
    id: n.id, titulo: tituloNodo(n), tituloEn: n.titulo.en, capitulo: capituloDe(n.id),
    hijos: (hijos.get(n.id) ?? []).map(arbol),
  });
  const raices = kb.nodos.filter((n) => n.tipo === 'campo');
  const temario = raices.flatMap((r) => (hijos.get(r.id) ?? []).map(arbol));

  const fuentes: FuenteD[] = kb.fuentes.map((f) => ({
    id: f.id, etiqueta: f.etiqueta, cita: f.cita, nivel: f.nivel,
    ...(f.url ? { url: f.url } : {}), ...(f.doi ? { doi: f.doi } : {}),
  }));

  return {
    generado: new Date().toISOString(), naturaleza: libro.indice.naturaleza,
    partes: libro.indice.partes.map((p) => ({ clave: p.clave, numero: p.numero, titulo: p.titulo, capitulos: p.capitulos.map((c) => c.clave) })),
    capitulos, fuentes, temario,
  };
}

export function escribirDatos(raiz: string, datos: DatosLibro): string {
  const out = path.join(raiz, 'src', 'generado', 'libro.json');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(datos) + '\n', 'utf8');
  return out;
}
