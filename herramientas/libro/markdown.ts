// Capítulos en Markdown: frontmatter, secciones con estado, bloques y notas [^ATL:xxxxx#aN].
import crypto from 'node:crypto';
import MarkdownIt from 'markdown-it';
import { pluginMatematicas } from './matematicas.ts';
import type { Bloque, CapituloFuente, SeccionFuente, TipoBloque } from './tipos.ts';

export const NOTA_RE = /\[\^(ATL:\d{5}#a\d+)\]/g;
const GRUPO_RE = /(?:\[\^ATL:\d{5}#a\d+\])+/g;
const SECCION_RE = /^##\s+(.+?)\s*\{#([a-z0-9-]+)((?:\s+\.[a-z0-9-]+)*)\s*\}\s*$/;
const DIDACTICOS = new Set<TipoBloque>(['analogia', 'para-pensar', 'interpretacion', 'figura']);

const md = new MarkdownIt({ html: false, linkify: false, typographer: false }).use(pluginMatematicas);

export function gruposDeNotas(texto: string): string[][] {
  return [...texto.matchAll(GRUPO_RE)].map((m) => [...m[0].matchAll(NOTA_RE)].map((x) => x[1]));
}

function frontmatter(texto: string): { datos: Record<string, string>; cuerpo: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(texto);
  if (!m) return { datos: {}, cuerpo: texto };
  const datos: Record<string, string> = {};
  for (const l of m[1].split(/\r?\n/)) {
    const i = l.indexOf(':');
    if (i > 0) datos[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  }
  return { datos, cuerpo: texto.slice(m[0].length) };
}

export function parseCapitulo(clave: string, texto: string): CapituloFuente {
  const { datos, cuerpo } = frontmatter(texto);
  const secciones: SeccionFuente[] = [];
  let sec: SeccionFuente | null = null;
  let buffer: string[] = [];
  let tipoPendiente: TipoBloque | null = null;
  let valla: TipoBloque | null = null;
  let enFormula = false;
  const preambulo: string[] = [];

  // La clave de un bloque sale de su contenido: insertar o mover otro bloque no invalida su veredicto.
  const claveBloque = (s: SeccionFuente, t: TipoBloque, txt: string) => {
    const base = `${clave}#${s.id}#${crypto.createHash('sha256').update(`${t}\n${txt.replace(/\s+/g, ' ')}`).digest('hex').slice(0, 8)}`;
    let k = base;
    for (let n = 2; s.bloques.some((b) => b.clave === k); n++) k = `${base}-${n}`;
    return k;
  };
  const cerrar = (tipo?: TipoBloque) => {
    const txt = buffer.join('\n').trim();
    buffer = [];
    if (!txt) return;
    if (!sec) { preambulo.push(txt); return; }
    const t: TipoBloque = tipo ?? tipoPendiente ?? 'parrafo';
    tipoPendiente = null;
    sec.bloques.push({ clave: claveBloque(sec, t, txt), tipo: t, md: txt, notas: gruposDeNotas(txt) });
  };

  for (const linea of cuerpo.split(/\r?\n/)) {
    if (valla) {
      if (linea.trim() === ':::') { cerrar(valla); valla = null; } else buffer.push(linea);
      continue;
    }
    if (enFormula) {
      buffer.push(linea);
      if (/^\s*(\$\$|\\\])/.test(linea)) enFormula = false;
      continue;
    }
    const s = SECCION_RE.exec(linea);
    if (s) {
      cerrar();
      tipoPendiente = null; // un marcador de transición no cruza de una sección a otra
      const atl = /\.atl-(\d{5})\b/.exec(s[3]);
      sec = { id: s[2], titulo: s[1].trim(), estado: /\.publicada\b/.test(s[3]) ? 'publicada' : 'en-preparacion', atl: atl ? `ATL:${atl[1]}` : null, bloques: [] };
      secciones.push(sec);
      continue;
    }
    const v = /^:::([a-z-]+)\s*$/.exec(linea.trim());
    if (v && DIDACTICOS.has(v[1] as TipoBloque)) { cerrar(); valla = v[1] as TipoBloque; continue; }
    if (/^<!--\s*transicion\s*-->$/.test(linea.trim())) { cerrar(); tipoPendiente = 'transicion'; continue; }
    if (/^\s*(\$\$|\\\[)\s*$/.test(linea)) { enFormula = true; buffer.push(linea); continue; }
    if (!linea.trim()) { cerrar(); continue; }
    buffer.push(linea);
  }
  if (valla) cerrar(valla); else cerrar();
  return { clave: datos.clave || clave, titulo: datos.titulo || '', entradilla: datos.entradilla || '', preambulo: preambulo.join('\n\n'), secciones };
}

export function renderBloque(b: Bloque, numeroInicial: number): { html: string; usadas: number } {
  let n = 0;
  const pref = b.clave.split('#').slice(0, 2).join('-');
  // U+E000 (uso privado) marca dónde va cada llamada; markdown-it lo conserva y la prosa no lo contiene.
  const conMarcas = b.md.replace(GRUPO_RE, () => `\uE000${n++}\uE000`);
  const html = md.render(conMarcas).replace(/\uE000(\d+)\uE000/g, (_, i) => {
    const k = numeroInicial + Number(i);
    return `<sup class="nota" id="ref-${pref}-${k}"><a href="#nota-${pref}-${k}" data-nota="${k}">${k}</a></sup>`;
  }).trim();
  return { html, usadas: n };
}
