import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, leer } from '../kb/cargar.ts';
import { parseCapitulo } from './markdown.ts';
import type { Libro, IndiceLibro, CapituloFuente, VerificacionProsa } from './tipos.ts';

export const dirLibro = (raiz: string) => path.join(raiz, 'kb', 'libro');

export function cargarLibro(raiz: string = RAIZ): Libro {
  const dir = dirLibro(raiz);
  const indice = leer<IndiceLibro>(path.join(dir, 'indice.json'));
  const capitulos = new Map<string, CapituloFuente>();
  const verificaciones = new Map<string, VerificacionProsa>();
  const dv = path.join(dir, 'verificacion');
  if (fs.existsSync(dv)) for (const f of fs.readdirSync(dv).filter((x) => x.endsWith('.json'))) {
    const v = leer<VerificacionProsa>(path.join(dv, f));
    verificaciones.set(v.capitulo, v);
  }
  const dc = path.join(dir, 'capitulos');
  if (fs.existsSync(dc)) for (const f of fs.readdirSync(dc).filter((x) => x.endsWith('.md')).sort()) {
    const clave = f.slice(0, -3);
    capitulos.set(clave, parseCapitulo(clave, fs.readFileSync(path.join(dc, f), 'utf8')));
  }
  return { raiz, indice, capitulos, verificaciones };
}
