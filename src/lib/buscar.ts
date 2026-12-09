// Búsqueda en el libro: títulos de capítulo y sección primero, luego el texto de las secciones publicadas.
import type { DatosLibro } from './datos.ts';
import type { Ruta } from './rutas.ts';

export interface Resultado { ruta: Ruta; titulo: string; contexto: string }

export const normalizar = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const ENTIDADES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' };
export function textoPlano(html: string): string {
  return html
    .replace(/<span class="katex-mathml">[\s\S]*?<\/span>/g, '')
    .replace(/<sup class="nota"[\s\S]*?<\/sup>/g, '')
    .replace(/<p class="rotulo">[\s\S]*?<\/p>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ENTIDADES[e])
    .replace(/\s+/g, ' ').trim();
}

/** Normaliza carácter a carácter para poder volver de una posición normalizada a la original. */
function indexar(s: string): { norm: string; origen: number[] } {
  let norm = ''; const origen: number[] = [];
  for (let i = 0; i < s.length; i++) {
    const n = normalizar(s[i]);
    for (let k = 0; k < n.length; k++) origen.push(i);
    norm += n;
  }
  return { norm, origen };
}

interface Entrada { ruta: Ruta; titulo: string; texto: string; esTitulo: boolean }
const cache = new WeakMap<DatosLibro, Entrada[]>();

function entradas(d: DatosLibro): Entrada[] {
  let e = cache.get(d);
  if (e) return e;
  const titulos: Entrada[] = [], textos: Entrada[] = [];
  for (const c of d.capitulos) {
    titulos.push({ ruta: { vista: 'capitulo', capitulo: c.clave, seccion: null }, titulo: `${c.numero} ${c.titulo}`, texto: c.titulo, esTitulo: true });
    c.secciones.forEach((s, i) => {
      const ruta: Ruta = { vista: 'capitulo', capitulo: c.clave, seccion: s.id };
      const titulo = `${c.numero}.${i + 1} ${s.titulo}`;
      titulos.push({ ruta, titulo, texto: s.titulo, esTitulo: true });
      if (s.html) textos.push({ ruta, titulo, texto: textoPlano(s.html), esTitulo: false });
    });
  }
  e = [...titulos, ...textos];
  cache.set(d, e);
  return e;
}

export function buscar(datos: DatosLibro, q: string, max = 12): Resultado[] {
  const nq = normalizar(q.trim());
  if (!nq) return [];
  const res: Resultado[] = [];
  for (const e of entradas(datos)) {
    const { norm, origen } = indexar(e.texto);
    const p = norm.indexOf(nq);
    if (p < 0) continue;
    let contexto = '';
    if (!e.esTitulo) {
      const ini = origen[p], fin = origen[Math.min(p + nq.length, origen.length) - 1] + 1;
      const a = Math.max(0, ini - 50), b = Math.min(e.texto.length, fin + 70);
      contexto = (a > 0 ? '…' : '') + e.texto.slice(a, b).trim() + (b < e.texto.length ? '…' : '');
    }
    res.push({ ruta: e.ruta, titulo: e.titulo, contexto });
    if (res.length >= max) break;
  }
  return res;
}
