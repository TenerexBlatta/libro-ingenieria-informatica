import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Kb, Ficha, Nodo } from './tipos.ts';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const leer = <T = any>(p: string): T => JSON.parse(fs.readFileSync(p, 'utf8'));
export const escribir = (p: string, d: unknown) => fs.writeFileSync(p, JSON.stringify(d, null, 1) + '\n', 'utf8');
export const hoy = () => new Date().toISOString().slice(0, 10);

const jsons = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : []);

export function cargar(raiz: string = RAIZ): Kb {
  const KB = path.join(raiz, 'kb');
  const registro = leer(path.join(KB, 'registro.json'));
  const fuentes = leer(path.join(KB, 'fuentes.json'));
  const nodos: Nodo[] = [];
  const origen = new Map<string, string>();
  for (const f of jsons(path.join(KB, 'estructura'))) {
    const d = leer(path.join(KB, 'estructura', f));
    const lista: Nodo[] = Array.isArray(d.nodos) ? d.nodos : [d];
    for (const n of lista) { nodos.push(n); origen.set(n.id, `estructura/${f}`); }
  }
  const contenido = new Map<string, Ficha & { _archivo: string }>();
  for (const f of jsons(path.join(KB, 'contenido'))) {
    const d = leer<Ficha>(path.join(KB, 'contenido', f));
    contenido.set(d.id, { ...d, _archivo: `contenido/${f}` });
  }
  return { raiz, registro, fuentes, nodos, origen, contenido };
}
