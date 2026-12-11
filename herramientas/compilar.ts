// Compilación del libro: datos (src/generado/libro.json) y HTML único (dist/libro.html, con Vite).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { cargarLibro } from './libro/cargar.ts';
import { generarDatos, escribirDatos } from './libro/generar.ts';
import type { Kb } from './kb/tipos.ts';

const rel = (raiz: string, p: string) => path.relative(raiz, p).split(path.sep).join('/');

/** Ejecuta `vite build` en `salida` (por omisión, dist/) y devuelve la ruta de libro.html. */
export function construirHtml(raiz: string, salida = path.join(raiz, 'dist')): string {
  const vite = path.join(path.dirname(createRequire(path.join(raiz, 'package.json')).resolve('vite/package.json')), 'bin', 'vite.js');
  execFileSync(process.execPath, [vite, 'build', '--logLevel', 'warn', '--outDir', salida], { cwd: raiz, stdio: ['ignore', 'inherit', 'inherit'] });
  const generado = path.join(salida, 'index.html');
  if (!fs.existsSync(generado)) throw new Error(`vite build no produjo ${generado}`);
  const out = path.join(salida, 'libro.html');
  fs.renameSync(generado, out);
  const modelosSrc = path.join(raiz, 'kb', 'libro', 'modelos');
  if (fs.existsSync(modelosSrc)) {
    fs.cpSync(modelosSrc, path.join(salida, 'modelos'), { recursive: true, force: true });
  }
  return out;
}

export function compilar(kb: Kb): void {
  const datos = generarDatos(kb, cargarLibro(kb.raiz));
  const json = escribirDatos(kb.raiz, datos);
  const pub = datos.capitulos.filter((c) => c.estado === 'publicado').length;
  console.log(`${rel(kb.raiz, json)} generado (${datos.capitulos.length} capítulos, ${pub} publicados)`);
  const html = construirHtml(kb.raiz);
  console.log(`${rel(kb.raiz, html)} generado (${(fs.statSync(html).size / 1024).toFixed(0)} KB)`);
}
